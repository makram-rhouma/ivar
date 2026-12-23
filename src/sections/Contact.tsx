import { AnimatePresence, motion } from 'motion/react';
import { useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2, Mail, MapPin, MessageCircle, Phone, Send, TriangleAlert } from 'lucide-react';
import { Img } from '../components/Img';
import { Magnetic } from '../components/Magnetic';
import { Reveal, SectionHeading } from '../components/Reveal';
import { useLang } from '../i18n/LanguageContext';
import { useContent } from '../hooks/usePortfolio';
import { supabase } from '../lib/supabase';
import { EMPTY_FORM, toPayload, validateContact, type ContactErrors } from '../lib/contact';

export function Contact() {
  const { t, tr } = useLang();
  const c = useContent().data.settings.contact;
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error' | 'rate' | 'offline'>('idle');
  const wa = c.whatsapp.replace(/\D/g, '');
  const tel = c.phone.replace(/[^\d+]/g, '');

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (form.company) { setStatus('ok'); return; } // honeypot: pretend success for bots
    const errs = validateContact(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    if (!supabase) { setStatus('offline'); return; }
    setStatus('sending');
    const { error } = await supabase.from('contact_messages').insert(toPayload(form));
    if (error) { setStatus(error.message.includes('rate_limited') ? 'rate' : 'error'); return; }
    setStatus('ok');
    setForm(EMPTY_FORM);
  }

  const field = (k: 'full_name' | 'email' | 'phone' | 'subject', label: string, type = 'text', auto?: string) => (
    <div>
      <label htmlFor={`c-${k}`} className="mb-2 block text-xs font-medium text-soft">{label}{(k === 'full_name' || k === 'email') && <span className="text-lime"> *</span>}</label>
      <input id={`c-${k}`} type={type} autoComplete={auto} value={form[k]} onChange={set(k)} className="field" dir={type === 'email' || type === 'tel' ? 'ltr' : undefined}
        aria-invalid={!!errors[k as keyof ContactErrors]} aria-describedby={errors[k as keyof ContactErrors] ? `e-${k}` : undefined} maxLength={k === 'subject' ? 200 : 254} />
      {errors[k as keyof ContactErrors] && <p id={`e-${k}`} className="mt-1.5 text-xs text-red-400">{t(errors[k as keyof ContactErrors]!)}</p>}
    </div>
  );

  const actions = [
    { href: `tel:${tel}`, label: t('call_now'), icon: Phone },
    { href: `mailto:${c.email}`, label: t('send_email'), icon: Mail },
    { href: `https://wa.me/${wa}`, label: t('whatsapp'), icon: MessageCircle, external: true },
  ];

  return (
    <section id="contact" className="relative isolate overflow-hidden py-24 sm:py-32">
      <Img src={c.background_url} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/90 to-ink" />
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading eyebrow={tr(c.eyebrow)} title={tr(c.headline)} sub={tr(c.subheadline)} />
          <Reveal delay={0.2}>
            <ul className="mt-10 space-y-4">
              <li className="flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-lime/10 text-lime"><Phone className="h-5 w-5" /></span><div><p className="text-xs text-soft">{t('phone')}</p><a href={`tel:${tel}`} className="font-medium hover:text-lime" dir="ltr">{c.phone}</a></div></li>
              <li className="flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-lime/10 text-lime"><Mail className="h-5 w-5" /></span><div className="min-w-0"><p className="text-xs text-soft">{t('email')}</p><a href={`mailto:${c.email}`} className="block truncate font-medium hover:text-lime">{c.email}</a></div></li>
              <li className="flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-lime/10 text-lime"><MapPin className="h-5 w-5" /></span><div><p className="text-xs text-soft">{t('location')}</p><p className="font-medium">{tr(c.location)}</p></div></li>
            </ul>
            <div className="mt-8 grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-3">
              {actions.map((a) => (
                <Magnetic key={a.label}>
                  <a href={a.href} {...(a.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="flex min-h-16 w-full flex-col items-center justify-center gap-1 rounded-2xl border border-white/15 px-3 text-xs font-semibold transition hover:border-lime hover:text-lime sm:min-h-12 sm:flex-row sm:gap-2 sm:rounded-full sm:px-5 sm:text-sm">
                    <a.icon className="h-5 w-5 sm:h-4 sm:w-4" />{a.label}
                  </a>
                </Magnetic>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <form onSubmit={submit} noValidate className="card relative p-6 backdrop-blur-xl sm:p-8" aria-labelledby="form-title">
            <h3 id="form-title" className="flex items-center gap-2 font-display text-xl font-bold"><Send className="h-5 w-5 text-lime rtl:-scale-x-100" />{t('send_message')}</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {field('full_name', t('f_name'), 'text', 'name')}
              {field('email', t('f_email'), 'email', 'email')}
              {field('phone', t('f_phone'), 'tel', 'tel')}
              {field('subject', t('f_subject'))}
            </div>
            <div className="mt-4">
              <label htmlFor="c-message" className="mb-2 block text-xs font-medium text-soft">{t('f_message')}<span className="text-lime"> *</span></label>
              <textarea id="c-message" rows={5} value={form.message} onChange={set('message')} className="field resize-y" maxLength={5000}
                aria-invalid={!!errors.message} aria-describedby={errors.message ? 'e-message' : undefined} />
              {errors.message && <p id="e-message" className="mt-1.5 text-xs text-red-400">{t(errors.message)}</p>}
            </div>
            {/* Honeypot: hidden from humans and assistive tech */}
            <div className="absolute -start-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
              <label>Company<input tabIndex={-1} autoComplete="off" value={form.company} onChange={set('company')} /></label>
            </div>
            <button type="submit" disabled={status === 'sending'} className="btn-lime mt-6 min-h-14 w-full text-base">
              {status === 'sending' ? <><Loader2 className="h-5 w-5 animate-spin" />{t('f_sending')}</> : <>{t('f_send')}<Send className="h-4 w-4 rtl:-scale-x-100" /></>}
            </button>
            <div aria-live="polite">
              <AnimatePresence mode="wait">
                {['ok', 'error', 'rate', 'offline'].includes(status) && (
                  <motion.p key={status} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    className={`mt-4 flex items-start gap-2 rounded-xl p-3 text-sm ${status === 'ok' ? 'bg-lime/10 text-lime' : 'bg-red-500/10 text-red-300'}`}>
                    {status === 'ok' ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> : <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />}
                    {t(status === 'ok' ? 'f_success' : status === 'rate' ? 'f_rate' : status === 'offline' ? 'f_offline' : 'f_error')}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
