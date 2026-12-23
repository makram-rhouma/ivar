export interface ContactForm { full_name: string; email: string; phone: string; subject: string; message: string; company: string }
export type ContactErrors = Partial<Record<'full_name' | 'email' | 'message', 'v_name' | 'v_email' | 'v_message'>>;

export const EMPTY_FORM: ContactForm = { full_name: '', email: '', phone: '', subject: '', message: '', company: '' };

/** Mirrors the DB check constraints so users get feedback before the request. */
export function validateContact(f: ContactForm): ContactErrors {
  const e: ContactErrors = {};
  const name = f.full_name.trim();
  if (name.length < 2 || name.length > 120) e.full_name = 'v_name';
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.trim()) || f.email.length > 254) e.email = 'v_email';
  const msg = f.message.trim();
  if (msg.length < 10 || msg.length > 5000) e.message = 'v_message';
  return e;
}

/** Payload for insert: trimmed and clipped to the DB limits. Honeypot (`company`) is never sent. */
export const toPayload = (f: ContactForm) => ({
  full_name: f.full_name.trim(), email: f.email.trim().toLowerCase(),
  phone: f.phone.trim().slice(0, 40), subject: f.subject.trim().slice(0, 200), message: f.message.trim(),
});
