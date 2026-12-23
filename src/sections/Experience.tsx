import { motion, useScroll } from 'motion/react';
import { useRef } from 'react';
import { Briefcase, MapPin } from 'lucide-react';
import { SectionHeading, ease } from '../components/Reveal';
import { useLang } from '../i18n/LanguageContext';
import { useContent } from '../hooks/usePortfolio';

export function Experience() {
  const { t, tr, trl } = useLang();
  const items = useContent().data.experiences;
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  if (!items.length) return null;
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading eyebrow={t('exp_eyebrow')} title={t('exp_title')} />
        <ol ref={ref} className="relative mt-16 space-y-12 ps-10 sm:ps-16 lg:ps-0">
          {/* Track + scroll-linked fill */}
          <span className="absolute bottom-0 start-[11px] top-0 w-0.5 bg-white/10 sm:start-[19px] lg:start-[calc(30%+19px)]" aria-hidden="true" />
          <motion.span className="absolute start-[11px] top-0 h-full w-0.5 origin-top bg-gradient-to-b from-lime to-lime/40 sm:start-[19px] lg:start-[calc(30%+19px)]" style={{ scaleY: scrollYProgress }} aria-hidden="true" />
          {items.map((e) => (
            <li key={e.id} className="relative lg:grid lg:grid-cols-[30%_1fr] lg:gap-16">
              <motion.span className="absolute -start-10 top-1 grid h-6 w-6 place-items-center rounded-full border-2 border-lime bg-ink sm:-start-16 sm:h-10 sm:w-10 lg:start-[calc(30%)]"
                initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 300, damping: 18 }}>
                <Briefcase className="hidden h-4 w-4 text-lime sm:block" />
              </motion.span>
              <motion.div className="mb-4 lg:mb-0 lg:pe-16 lg:text-end"
                initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease }}>
                <p className="font-display text-3xl font-bold sm:text-4xl">
                  {e.start_label}<span className="text-soft"> – </span><span className={e.is_current ? 'text-lime' : ''}>{tr(e.end_label)}</span>
                </p>
                {e.is_current && <span className="mt-2 inline-flex items-center gap-2 rounded-full bg-lime/10 px-3 py-1 text-xs font-semibold text-lime"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime" />{t('current')}</span>}
              </motion.div>
              <motion.article className="card p-6 sm:p-8 lg:ms-12"
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10%' }} transition={{ duration: 0.8, delay: 0.1, ease }}>
                <h3 className="font-display text-2xl font-bold">{tr(e.role)}</h3>
                <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                  <span className="font-semibold text-lime">{e.company}</span>
                  <span className="flex items-center gap-1 text-soft"><MapPin className="h-4 w-4" />{tr(e.location)}</span>
                </p>
                <ul className="mt-6 grid gap-3">
                  {trl(e.responsibilities).map((r, j) => (
                    <motion.li key={j} className="flex gap-3 text-sm leading-relaxed text-white/85 sm:text-base"
                      initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + j * 0.06 }}>
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-lime" />{r}
                    </motion.li>
                  ))}
                </ul>
              </motion.article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
