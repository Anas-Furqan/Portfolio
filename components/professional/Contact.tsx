'use client';

import { useState, type FormEvent } from 'react';
import { personalInfo } from '@/data/content';
import SectionHeader from './SectionHeader';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import { BlurFade } from '@/components/ui/blur-fade';
import { StatefulButton } from '@/components/ui/stateful-button';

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
  { label: 'Phone', value: personalInfo.phone, href: telHref },
  { label: 'WhatsApp', value: 'Message on WhatsApp', href: personalInfo.whatsapp, external: true },
  { label: 'LinkedIn', value: 'in/anas-furqan', href: personalInfo.linkedin, external: true },
  { label: 'GitHub', value: 'Anas-Furqan', href: personalInfo.github, external: true },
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
      setTimeout(() => setCopied(false), 1500);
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
    className: 'field mt-2',
  });

  const FieldError = ({ k }: { k: keyof Fields }) =>
    errors[k] ? (
      <p id={`contact-${k}-error`} className="mt-2 text-sm" style={{ color: 'var(--danger)' }}>
        {errors[k]}
      </p>
    ) : null;

  const btnState = status.kind === 'sending' ? 'loading' : status.kind === 'sent' ? 'success' : status.kind === 'error' ? 'error' : 'idle';
  type Row = { label: string; value: string; href: string; external?: boolean; copy?: boolean };
  const rows: Row[] = [{ label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}`, copy: true }, ...channels];

  return (
    <section id="contact" className="section-pad pb-[var(--section-y)]">
      <div className="wrap">
        <SectionHeader n="05" title="Get in touch" intro="Open to internships, full-time roles and hackathon teams." />

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <dl className="border-b border-line">
            {rows.map(({ label, value, href, external, copy }, i) => (
              <BlurFade key={label} delay={i * 0.06} className="grid grid-cols-[96px_1fr] items-center gap-4 border-t border-line py-3">
                <dt className="text-sm text-muted">{label}</dt>
                <dd className="flex min-w-0 flex-wrap items-center justify-between gap-2">
                  <a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} className="u-link break-all">
                    {value}
                  </a>
                  {copy && (
                    <button type="button" onClick={copyEmail} className="btn-outline btn-sm shrink-0" aria-live="polite">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={copied ? 'done' : 'copy'}
                          className="inline-flex"
                          initial={{ opacity: 0, scale: 0.6, rotate: -45 }}
                          animate={{ opacity: 1, scale: 1, rotate: 0 }}
                          exit={{ opacity: 0, scale: 0.6, rotate: 45 }}
                          transition={{ duration: 0.2, ease: 'easeOut' }}
                        >
                          {copied ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
                        </motion.span>
                      </AnimatePresence>
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  )}
                </dd>
              </BlurFade>
            ))}
          </dl>

          <form onSubmit={onSubmit} noValidate className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <BlurFade className="field-wrap">
                <label htmlFor="contact-name" className="text-sm font-medium">Name</label>
                <input {...fieldProps('name')} type="text" autoComplete="name" />
                <FieldError k="name" />
              </BlurFade>
              <BlurFade className="field-wrap" delay={0.06}>
                <label htmlFor="contact-email" className="text-sm font-medium">Email</label>
                <input {...fieldProps('email')} type="email" autoComplete="email" inputMode="email" />
                <FieldError k="email" />
              </BlurFade>
            </div>
            <BlurFade className="field-wrap" delay={0.12}>
              <label htmlFor="contact-message" className="text-sm font-medium">Message</label>
              <textarea {...fieldProps('message')} rows={5} className="field mt-2 resize-y" />
              <FieldError k="message" />
            </BlurFade>
            {/* Honeypot for bots — hidden from people and screen readers */}
            <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

            <BlurFade delay={0.18} className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <StatefulButton type="submit" state={btnState} disabled={status.kind === 'sending'}>
                Send message
              </StatefulButton>
              <div aria-live="polite" role="status" className="text-sm">
                <AnimatePresence mode="wait">
                  {status.kind === 'sent' && (
                    <motion.span key="sent" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ color: 'var(--success)' }}>
                      {status.text}
                    </motion.span>
                  )}
                  {status.kind === 'error' && (
                    <motion.span key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ color: 'var(--danger)' }}>
                      {status.text}{' '}
                      <a href={`mailto:${personalInfo.email}`} className="link">Email me</a>
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </BlurFade>
          </form>
        </div>
      </div>
    </section>
  );
}
