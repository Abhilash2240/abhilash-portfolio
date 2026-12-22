import express from 'express';
import rateLimit from 'express-rate-limit';
import pg from 'pg';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is required in environment variables.');
}

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 5000,
});

pool.on('error', (err) => {
  console.error('PostgreSQL pool error:', err.message);
});

const initSql = await readFile(new URL('../db/init.sql', import.meta.url), 'utf8');
await pool.query(initSql);

const app = express();
app.disable('x-powered-by');

if (process.env.TRUST_PROXY) {
  app.set('trust proxy', Number(process.env.TRUST_PROXY));
}

// Basic security headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Too many messages sent. Please try again in 15 minutes.' },
});

app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok' });
  } catch {
    res.status(503).json({ status: 'error' });
  }
});

app.post(
  '/api/contact',
  contactLimiter,
  express.json({ limit: '10kb' }),
  async (req, res) => {
    const readText = (key) =>
      typeof req.body?.[key] === 'string' ? req.body[key].trim() : '';

    // Honeypot spam trap: return silent success without storing
    if (readText('website')) {
      return res.status(201).json({ ok: true });
    }

    const name = readText('name');
    const email = readText('email');
    const message = readText('message');

    if (name.length < 2 || name.length > 80) {
      return res
        .status(400)
        .json({ error: 'Name must be between 2 and 80 characters.' });
    }

    if (email.length > 254 || !EMAIL_RE.test(email)) {
      return res
        .status(400)
        .json({ error: 'Please provide a valid email address.' });
    }

    if (message.length < 10 || message.length > 2000) {
      return res
        .status(400)
        .json({ error: 'Message must be between 10 and 2,000 characters.' });
    }

    try {
      await pool.query(
        'INSERT INTO messages (name, email, message) VALUES ($1, $2, $3)',
        [name, email, message]
      );
      return res.status(201).json({ ok: true });
    } catch (err) {
      console.error('Failed to save contact message:', err.message);
      return res
        .status(500)
        .json({ error: 'Could not save your message right now.' });
    }
  }
);

const distDir = fileURLToPath(new URL('../dist', import.meta.url));
app.use(express.static(distDir));

// Error handler for malformed JSON payloads, etc.
app.use((err, req, res, next) => {
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON request body.' });
  }
  return res.status(err?.status || 500).json({ error: 'Invalid request.' });
});

const port = Number(process.env.PORT) || 3000;
app.listen(port, () => {
  console.log(`Portfolio server listening on http://localhost:${port}`);
});
