import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { ArrowRight, Award, Mail, MapPin, Plane } from 'lucide-react';
import { Img } from '../components/Img';
import { LogoMark } from '../components/Logo';
import { Magnetic } from '../components/Magnetic';
import { ease } from '../components/Reveal';
import { useLang } from '../i18n/LanguageContext';
import { useContent } from '../hooks/usePortfolio';

export function Hero() {
  const { t, tr } = useLang();
  const { hero: h, general } = useContent().data.settings;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const lines = [tr(h.line1), tr(h.line2), tr(h.line3)];

  return (
    <section id="home" ref={ref} className="relative isolate flex min-h-[100svh] items-end overflow-hidden pb-16 pt-28 lg:items-center lg:pb-24">
      {/* Image: full-bleed on mobile, end-side on desktop */}
      <motion.div className="absolute inset-0 -z-10 lg:start-[38%]" style={{ y: imgY }}>
        <motion.div className="h-full w-full" initial={{ scale: 1.18, opacity: 0 }} animate={{ scale: 1.05, opacity: 1 }} transition={{ duration: 1.8, ease }}>
          <Img src={h.image_url} alt={tr(h.image_alt)} priority sizes="(min-width:1024px) 62vw, 100vw" className="h-full w-full object-cover object-[60%_20%]" />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink from-30% via-ink/60 to-ink/0 lg:bg-gradient-to-r lg:from-ink lg:via-ink/85 lg:to-ink/10 rtl:lg:bg-gradient-to-l" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent" />
      <div className="grain absolute inset-0 -z-10 opacity-60" />

      {/* Animated lime slashes */}
      <div className="pointer-events-none absolute -end-24 top-0 -z-10 hidden h-full w-[40%] lg:block" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <motion.span key={i} className="absolute top-[-10%] h-[130%] origin-top bg-gradient-to-b from-lime/0 via-lime/70 to-lime/0"
            style={{ insetInlineStart: `${20 + i * 14}%`, width: i === 1 ? 10 : 3, rotate: 24 }}
            initial={{ scaleY: 0, opacity: 0 }} animate={{ scaleY: 1, opacity: i === 1 ? 0.55 : 0.35 }}
            transition={{ duration: 1.4, delay: 0.6 + i * 0.15, ease }} />
        ))}
      </div>
      <motion.div className="pointer-events-none absolute -start-40 top-1/3 -z-10 h-96 w-96 rounded-full bg-lime/10 blur-3xl"
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }} transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }} aria-hidden="true" />

      <motion.div className="container-x" style={{ y: textY, opacity: fade }}>
        <div className="max-w-4xl">
          <motion.p className="mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-soft sm:text-xs rtl:text-sm rtl:normal-case rtl:tracking-normal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.6 }}>
            <LogoMark className="h-7 w-7 shrink-0 text-white" />{tr(general.title)}
          </motion.p>
          <motion.p className="eyebrow hidden sm:block" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.6 }}>
            {tr(h.eyebrow)}
          </motion.p>
          <h1 className="mt-2 font-display sm:mt-5 text-[clamp(2.25rem,9vw,4.25rem)] font-bold uppercase italic leading-[0.92] tracking-tight rtl:not-italic rtl:normal-case rtl:leading-[1.2]">
            {lines.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-1">
                <motion.span className={`block ${i === 2 ? 'text-lime' : ''}`} initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 1 + i * 0.12, ease }}>
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.45, duration: 0.7 }}>
            {tr(h.intro)}
          </motion.p>
          <motion.div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6, duration: 0.7 }}>
            <Magnetic><a href="#experience" className="btn-lime group w-full min-h-14 px-8 text-base sm:w-auto">{t('explore')}<ArrowRight className="h-5 w-5 transition group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" /></a></Magnetic>
            <Magnetic><a href="#contact" className="btn-ghost w-full min-h-14 px-8 text-base sm:w-auto"><Mail className="h-5 w-5" />{t('contact_me')}</a></Magnetic>
          </motion.div>
          <motion.div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8, duration: 0.8 }}>
            <div className="flex items-center gap-3 rounded-2xl border border-lime/25 bg-ink/50 py-2 pe-4 ps-2 backdrop-blur">
              <motion.span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-lime text-ink" animate={{ rotate: [0, -8, 8, 0] }} transition={{ delay: 2.4, duration: 0.8 }}>
                <Award className="h-5 w-5" />
              </motion.span>
              <span className="text-[11px] font-semibold uppercase leading-snug tracking-wider sm:text-xs rtl:normal-case rtl:tracking-normal">{tr(h.badge)}</span>
            </div>
            <span className="flex items-center gap-2 text-sm text-soft"><MapPin className="h-4 w-4 text-lime" />{tr(h.location)}<span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime" /></span>
          </motion.div>
          {h.opportunity_visible && tr(h.opportunity) && (
            <motion.p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm text-white/90 ring-1 ring-white/10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}>
              <Plane className="h-4 w-4 text-lime rtl:-scale-x-100" />{tr(h.opportunity)}
            </motion.p>
          )}
        </div>
      </motion.div>
    </section>
  );
}
