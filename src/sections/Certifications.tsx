import { motion } from 'motion/react';
import { Award, BadgeCheck, CalendarDays, ExternalLink, Hash, Languages } from 'lucide-react';
import { Img } from '../components/Img';
import { LogoMark } from '../components/Logo';
import { SectionHeading, ease } from '../components/Reveal';
import { useLang } from '../i18n/LanguageContext';
import { useContent } from '../hooks/usePortfolio';
import type { Certification } from '../types/content';

function CertCard({ c, i, featured }: { c: Certification; i: number; featured?: boolean }) {
  const { t, tr } = useLang();
  const link = c.file_url || c.image_url;
  return (
    <motion.article
      className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br from-lime/40 via-white/10 to-white/5 p-px ${featured ? 'md:col-span-2 lg:row-span-2' : ''}`}
      initial={{ opacity: 0, y: 30, rotateX: 8 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, margin: '-5%' }}
      transition={{ delay: (i % 3) * 0.08, duration: 0.8, ease }} whileHover={{ y: -4 }}
    >
      <div className="relative flex h-full flex-col rounded-[23px] bg-navy p-6 sm:p-7">
        {featured && <div className="pointer-events-none absolute -end-20 -top-20 h-64 w-64 rounded-full bg-lime/15 blur-3xl" aria-hidden="true" />}
        {featured && !c.image_url && (
          <LogoMark className="pointer-events-none absolute -bottom-8 -end-8 hidden h-64 w-64 text-white/[0.04] opacity-60 lg:block" />
        )}
        {featured && c.image_url && <Img src={c.image_url} alt={tr(c.title)} className="mb-6 aspect-[16/10] w-full rounded-2xl object-cover" sizes="(min-width:1024px) 50vw, 100vw" />}
        <div className="flex items-start justify-between gap-4">
          <span className={`grid shrink-0 place-items-center rounded-2xl ${featured ? 'h-16 w-16 bg-lime text-ink' : 'h-12 w-12 bg-lime/10 text-lime'}`}>
            <Award className={featured ? 'h-8 w-8' : 'h-6 w-6'} />
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1 text-xs text-soft"><CalendarDays className="h-3.5 w-3.5" />{tr(c.date_label)}</span>
        </div>
        <h3 className={`mt-5 font-display font-bold leading-tight ${featured ? 'text-2xl sm:text-4xl' : 'text-lg'}`}>{tr(c.title)}</h3>
        <p className="mt-2 text-sm font-medium text-lime">{tr(c.issuer)}</p>
        {tr(c.recognition) && <p className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-3 py-1.5 text-xs font-semibold text-lime"><BadgeCheck className="h-4 w-4" />{tr(c.recognition)}</p>}
        {tr(c.details) && <p className="mt-3 text-sm leading-relaxed text-soft">{tr(c.details)}</p>}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
          {c.certificate_no ? <span className="flex items-center gap-1.5 font-mono text-xs text-white/70" dir="ltr"><Hash className="h-3.5 w-3.5 text-lime" /><span className="sr-only">{t('cert_no')}</span>{c.certificate_no}</span> : <span />}
          {link && <a href={link} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/5 px-4 text-sm font-semibold hover:bg-lime hover:text-ink">{t('view_cert')}<ExternalLink className="h-4 w-4 rtl:-scale-x-100" /></a>}
        </div>
      </div>
    </motion.article>
  );
}

export function Certifications() {
  const { t, tr } = useLang();
  const all = useContent().data.certifications;
  const fitness = all.filter((c) => c.category !== 'additional');
  const extra = all.filter((c) => c.category === 'additional');
  if (!all.length) return null;
  return (
    <section id="certifications" className="relative overflow-hidden bg-navy/40 py-24 sm:py-32">
      <div className="grain absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="container-x relative">
        <SectionHeading eyebrow={t('cert_eyebrow')} title={t('cert_title')} sub={t('cert_sub')} />
        <div className="mt-14 grid gap-5 [perspective:1200px] md:grid-cols-2 lg:grid-cols-3">
          {fitness.map((c, i) => <CertCard key={c.id} c={c} i={i} featured={i === 0} />)}
        </div>
        {extra.length > 0 && (
          <div className="mt-16">
            <h3 className="flex items-center gap-3 font-display text-lg font-semibold uppercase tracking-wider text-soft rtl:normal-case rtl:tracking-normal">
              <Languages className="h-5 w-5 text-lime" />{t('cert_additional')}
            </h3>
            <ul className="mt-5 grid gap-4 md:grid-cols-2">
              {extra.map((c) => (
                <li key={c.id} className="card flex flex-wrap items-center justify-between gap-3 p-5">
                  <div><p className="font-display font-semibold">{tr(c.title)}</p><p className="text-sm text-soft">{tr(c.issuer)} · {tr(c.date_label)}</p></div>
                  {(c.file_url || c.image_url) && <a href={c.file_url || c.image_url} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-lime hover:underline">{t('view_cert')}</a>}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
