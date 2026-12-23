import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { Img } from '../components/Img';
import { LogoMark } from '../components/Logo';
import { Reveal, SectionHeading, ease } from '../components/Reveal';
import { useLang } from '../i18n/LanguageContext';
import { useContent } from '../hooks/usePortfolio';

export function About() {
  const { tr, trl } = useLang();
  const a = useContent().data.settings.about;
  return (
    <section id="about" className="relative overflow-x-clip py-24 sm:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <motion.div className="relative mx-auto w-full max-w-md lg:max-w-none" initial="hidden" whileInView="show" viewport={{ once: true, margin: '-15%' }}>
          <div className="absolute -inset-3 translate-x-5 translate-y-5 rounded-[28px] border border-lime/40 rtl:-translate-x-5" aria-hidden="true" />
          <motion.div className="relative aspect-[4/5] overflow-hidden rounded-[28px]" variants={{ hidden: { clipPath: 'inset(100% 0 0 0)' }, show: { clipPath: 'inset(0% 0 0 0)' } }} transition={{ duration: 1.2, ease }}>
            <Img src={a.image_url} alt={tr(a.image_alt)} sizes="(min-width:1024px) 40vw, 90vw" className="h-full w-full object-cover transition duration-[1.5s] hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent" />
          </motion.div>
          <div className="absolute -bottom-6 end-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-navy/90 p-4 shadow-2xl backdrop-blur sm:end-[-1.5rem]">
            <LogoMark className="h-10 w-10 text-white" />
            <div className="font-display leading-tight"><p className="text-xl font-bold text-lime">EQF 4</p><p className="text-xs text-soft">EuropeActive</p></div>
          </div>
        </motion.div>
        <div>
          <SectionHeading eyebrow={tr(a.eyebrow)} title={tr(a.title)} />
          <div className="mt-8 space-y-5 text-base leading-relaxed text-white/80 sm:text-lg">
            {tr(a.bio).split(/\n\s*\n/).map((p, i) => <Reveal key={i} delay={0.1 * i}><p>{p}</p></Reveal>)}
          </div>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {trl(a.highlights).map((h, i) => (
              <motion.li key={h} className="flex items-center gap-3 rounded-xl border border-white/8 bg-navy/60 px-4 py-3 text-sm font-medium"
                initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07, duration: 0.6, ease }}>
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-lime text-ink"><Check className="h-3.5 w-3.5" strokeWidth={3} /></span>{h}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
