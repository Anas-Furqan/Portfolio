'use client';

import type React from 'react';
import { useState, type FormEvent } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { personalInfo } from '@/data/content';

/*
 * Messages are delivered by FormSubmit (no backend needed).
 * The first submission sends a one-time activation email to the inbox.
 * Override with NEXT_PUBLIC_CONTACT_ENDPOINT to use another provider
 * that accepts a JSON POST and returns 2xx on success.
 */
const ENDPOINT =
  process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? `https://formsubmit.co/ajax/${personalInfo.email}`;

type Fields = { name: string; email: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = { kind: 'idle' | 'sending' | 'sent' | 'error'; text?: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = 'Please enter your name.';
  if (!f.email.trim()) e.email = 'Please enter your email.';
  else if (!EMAIL_RE.test(f.email.trim())) e.email = 'That email address doesn’t look right.';
  if (f.message.trim().length < 10) e.message = 'Please write at least 10 characters.';
  return e;
}

const telHref = `tel:${personalInfo.phone.replace(/\s/g, '')}`;

const channels = [
  { Icon: Phone, label: 'Phone', value: personalInfo.phone, href: telHref },
  { Icon: MessageCircle, label: 'WhatsApp', value: 'Message on WhatsApp', href: personalInfo.whatsapp, external: true },
  { Icon: Linkedin, label: 'LinkedIn', value: 'in/anas-furqan', href: personalInfo.linkedin, external: true },
  { Icon: Github, label: 'GitHub', value: 'Anas-Furqan', href: personalInfo.github, external: true },
];

export default function Contact() {
  const [fields, setFields] = useState<Fields>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [copied, setCopied] = useState(false);

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    setFields((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const honey = (e.currentTarget.elements.namedItem('_honey') as HTMLInputElement | null)?.value;
    const errs = validate(fields);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    if (honey) return; // bot

    setStatus({ kind: 'sending' });
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: fields.name.trim(),
          email: fields.email.trim(),
          message: fields.message.trim(),
          _subject: `Portfolio message from ${fields.name.trim()}`,
          _template: 'table',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === 'false' || data.success === false) throw new Error(data.message);
      setStatus({ kind: 'sent', text: 'Thanks — your message was sent. I’ll reply by email soon.' });
      setFields({ name: '', email: '', message: '' });
    } catch {
      setStatus({ kind: 'error', text: 'Sorry, the message couldn’t be sent. Please try again or email me directly.' });
    }
  };

  const fieldProps = (k: keyof Fields) => ({
    id: `contact-${k}`,
    name: k,
    value: fields[k],
    onChange: set(k),
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': errors[k] ? `contact-${k}-error` : undefined,
    className: 'field mt-1.5',
  });

  const FieldError = ({ k }: { k: keyof Fields }) =>
    errors[k] ? (
      <p id={`contact-${k}-error`} className="mt-1.5 text-sm" style={{ color: 'var(--danger)' }}>
        {errors[k]}
      </p>
    ) : null;

  return (
    <section id="contact" className="section-pad" style={{ background: 'var(--bg-elevated)' }}>
      <div className="wrap">
        <p className="label mb-3" data-reveal>Contact</p>
        <h2 className="heading" data-reveal style={{ "--d": "60ms" } as React.CSSProperties}>Get in touch</h2>
        <p className="mt-2 max-w-md" style={{ color: 'var(--ink-2)' }}>
          Open to internships, full-time roles and hackathon teams.
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <div data-reveal>
            <div className="card flex items-center justify-between gap-3 p-4">
              <a href={`mailto:${personalInfo.email}`} className="flex min-w-0 items-center gap-3 hover:underline">
                <Mail size={18} style={{ color: 'var(--accent)' }} className="shrink-0" aria-hidden />
                <span className="truncate text-sm font-medium">{personalInfo.email}</span>
              </a>
              <button type="button" onClick={copyEmail} className="btn-ghost btn-sm shrink-0" aria-live="polite">
                {copied ? <><Check size={14} aria-hidden /> Copied</> : <><Copy size={14} aria-hidden /> Copy</>}
              </button>
            </div>

            <ul className="mt-4 space-y-1">
              {channels.map(({ Icon, label, value, href, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="group flex items-center gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-[var(--surface-hover)]"
                  >
                    <Icon size={17} style={{ color: 'var(--ink-3)' }} aria-hidden />
                    <span className="w-20 text-sm" style={{ color: 'var(--ink-3)' }}>{label}</span>
                    <span className="text-sm transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[var(--accent)]">{value}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form onSubmit={onSubmit} noValidate data-reveal style={{ "--d": "100ms" } as React.CSSProperties} className="card space-y-4 p-5 sm:p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="text-sm font-medium">Name</label>
                <input {...fieldProps('name')} type="text" autoComplete="name" />
                <FieldError k="name" />
              </div>
              <div>
                <label htmlFor="contact-email" className="text-sm font-medium">Email</label>
                <input {...fieldProps('email')} type="email" autoComplete="email" inputMode="email" />
                <FieldError k="email" />
              </div>
            </div>
            <div>
              <label htmlFor="contact-message" className="text-sm font-medium">Message</label>
              <textarea {...fieldProps('message')} rows={5} className="field mt-1.5 resize-y" />
              <FieldError k="message" />
            </div>
            {/* Honeypot for bots — hidden from people and screen readers */}
            <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <button type="submit" className="btn-primary" disabled={status.kind === 'sending'}>
                <Send size={15} aria-hidden /> {status.kind === 'sending' ? 'Sending…' : 'Send message'}
              </button>
              <div aria-live="polite" role="status" className="text-sm">
                {status.kind === 'sent' && <span style={{ color: 'var(--success)' }}>{status.text}</span>}
                {status.kind === 'error' && (
                  <span style={{ color: 'var(--danger)' }}>
                    {status.text}{' '}
                    <a href={`mailto:${personalInfo.email}`} className="link">Email me</a>
                  </span>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
