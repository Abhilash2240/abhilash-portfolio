# Gundelli Abhilash — Portfolio

Modern, animated personal portfolio built with **React**, **TypeScript**, **Vite**, **GSAP (ScrollTrigger)**, **Express**, and **PostgreSQL**.

Requires Node.js `22.9+` and PostgreSQL (for persisting contact form submissions).

## Features

- Warm alabaster editorial design with a restrained cobalt accent (`#2F45C5`)
- Floating interactive Developer ID card with 3D tilt, specular sheen, and photo fallback (`public/photo.jpg` → Google Drive thumbnail → monogram)
- GSAP ScrollTrigger choreography (staggered headline reveals, ambient parallax, section reveals, reduced-motion support)
- Accessible mobile-first layout (skip link, keyboard navigation, ARIA live regions, no horizontal overflow)
- Full-stack contact form with client & server validation, honeypot spam protection, security headers, and rate limiting (5 requests / 15 min)
- `/api/health` endpoint for readiness checks

## Local Development

```bash
npm ci
cp .env.example .env    # set DATABASE_URL to your PostgreSQL instance
npm run dev             # frontend at http://localhost:5173
```

To run the full stack with contact persistence:

```bash
npm run build
npm start               # serves API + built frontend at http://localhost:3000
```

The `messages` table is automatically created on server startup from [db/init.sql](./db/init.sql).

## Docker

```bash
docker build -t abhilash-portfolio .
docker run -p 3000:3000 -e DATABASE_URL=postgresql://user:password@host:5432/portfolio abhilash-portfolio
```

## Notes

- `public/resume.pdf` powers the Download Resume buttons (keep the phone number removed when updating).
- Optionally place a square `public/photo.jpg` to serve the profile photo locally instead of the Google Drive fallback.
- Behind a reverse proxy (Render, Railway, etc.), set `TRUST_PROXY=1`.
- Inspect saved messages with:

```sql
SELECT id, name, email, message, created_at
FROM messages
ORDER BY created_at DESC;
```
