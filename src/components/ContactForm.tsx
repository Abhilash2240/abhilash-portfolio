import { useState, type FormEvent } from 'react';
import { ArrowRight, Loader2 } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

type FormState = 'idle' | 'loading' | 'ok' | 'error';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const [status, setStatus] = useState<FormState>('idle');
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get('name') ?? '').trim(),
      email: String(formData.get('email') ?? '').trim(),
      message: String(formData.get('message') ?? '').trim(),
      website: String(formData.get('website') ?? '').trim(),
    };

    if (payload.name.length < 2 || payload.name.length > 80) {
      setStatus('error');
      setFeedback('Please enter your name (2 to 80 characters).');
      return;
    }

    if (payload.email.length > 254 || !EMAIL_RE.test(payload.email)) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    if (payload.message.length < 10 || payload.message.length > 2000) {
      setStatus('error');
      setFeedback('Please write a message between 10 and 2,000 characters.');
      return;
    }

    setStatus('loading');
    setFeedback('Sending your message...');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15000),
      });

      const contentType = response.headers.get('content-type') || '';
      const data = contentType.includes('application/json')
        ? await response.json()
        : null;

      if (!response.ok) {
        throw new Error(
          data?.error ||
            'The contact service is currently unavailable. Please email directly.'
        );
      }

      form.reset();
      setStatus('ok');
      setFeedback('Message received — thank you for reaching out.');
    } catch (err) {
      const detail =
        err instanceof Error
          ? err.message
          : 'Could not send your message right now.';
      setStatus('error');
      setFeedback(`${detail} You can also email ${PROFILE.email}.`);
    }
  }

  return (
    <form className="dark-form" onSubmit={handleSubmit} noValidate>
      <div className="dark-field">
        <label htmlFor="contact-name">Your name</label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          minLength={2}
          maxLength={80}
          autoComplete="name"
          placeholder="Name or company"
        />
      </div>

      <div className="dark-field">
        <label htmlFor="contact-email">Email address</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="you@company.com"
        />
      </div>

      <div className="dark-field">
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="message"
          required
          minLength={10}
          maxLength={2000}
          rows={4}
          placeholder="Share a role, internship opportunity, or project idea..."
        />
      </div>

      {/* Honeypot anti-spam trap */}
      <input
        className="honeypot"
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
        <button
          className="btn btn-accent"
          type="submit"
          disabled={status === 'loading'}
        >
          {status === 'loading' ? (
            <>
              <Loader2 size={16} aria-hidden="true" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>Send message</span>
              <ArrowRight size={16} aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      {status !== 'idle' && (
        <p className={`form-status ${status}`} role="status" aria-live="polite">
          {feedback}
        </p>
      )}
    </form>
  );
}
