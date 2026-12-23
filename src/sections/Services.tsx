import { motion } from 'motion/react';
import { Icon } from '../components/Icon';
import { Img } from '../components/Img';
import { SectionHeading, ease } from '../components/Reveal';
import { useLang } from '../i18n/LanguageContext';
import { useContent } from '../hooks/usePortfolio';

export function Services() {
  const { t, tr, trl } = useLang();
  const services = useContent().data.services;
  if (!services.length) return null;
  return (
    <section id="coaching" className="relative overflow-hidden bg-navy/40 py-24 sm:py-32">
      <div className="pointer-events-none absolute -end-40 top-20 h-[30rem] w-[30rem] rounded-full bg-lime/5 blur-3xl" aria-hidden="true" />
      <div className="container-x">
        <SectionHeading eyebrow={t('services_eyebrow')} title={t('services_title')} sub={t('services_sub')} />
      </div>
      {/* Mobile: swipeable snap carousel. md+: grid */}
      <ul className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:px-8 md:container-x md:grid md:grid-cols-2 md:overflow-visible md:pb-0 xl:grid-cols-4">
        {services.map((s, i) => (
          <motion.li key={s.id} className="group relative w-[82%] shrink-0 snap-center overflow-hidden rounded-3xl border border-white/8 bg-ink sm:w-[60%] md:w-auto"
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-5%' }}
            transition={{ delay: (i % 4) * 0.08, duration: 0.7, ease }} whileHover={{ y: -6 }}>
            <div className="relative h-44 overflow-hidden">
              <Img src={s.image_url} alt="" sizes="(min-width:1280px) 25vw, (min-width:768px) 50vw, 82vw" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <span className="absolute start-4 top-4 font-display text-xs font-bold text-white/60">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <div className="relative -mt-8 p-6 pt-0">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-lime text-ink shadow-[0_10px_30px_-10px] shadow-lime transition-transform duration-500 group-hover:rotate-[-8deg]">
                <Icon name={s.icon} className="h-7 w-7" />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold leading-tight">{tr(s.title)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-soft">{tr(s.description)}</p>
              <ul className="mt-4 space-y-1.5 border-t border-white/8 pt-4">
                {trl(s.bullets).map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-white/85"><span className="mt-2 h-1 w-3 shrink-0 rounded-full bg-lime" />{b}</li>
                ))}
              </ul>
            </div>
            <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-lime transition-transform duration-500 group-hover:scale-x-100 rtl:origin-right" />
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
