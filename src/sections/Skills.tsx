import { motion } from 'motion/react';
import { Activity, Dumbbell, HeartPulse } from 'lucide-react';
import { Icon } from '../components/Icon';
import { SectionHeading, ease } from '../components/Reveal';
import { useLang } from '../i18n/LanguageContext';
import { useContent } from '../hooks/usePortfolio';
import type { UIKey } from '../i18n/ui';

const CATS = [
  { key: 'preparation', label: 'cat_preparation', icon: Dumbbell },
  { key: 'performance', label: 'cat_performance', icon: Activity },
  { key: 'health', label: 'cat_health', icon: HeartPulse },
] as const;

export function Skills() {
  const { t, tr } = useLang();
  const { skills, personal_skills, languages } = useContent().data;
  const marquee = skills.map((s) => tr(s.name));
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading eyebrow={t('skills_eyebrow')} title={t('skills_title')} />
      </div>

      {/* Marquee: kept LTR so the loop math works in both languages */}
      {marquee.length > 0 && (
        <div className="relative mt-12 overflow-hidden border-y border-white/8 bg-lime py-4 text-ink" dir="ltr" aria-hidden="true">
          <div className="marquee flex w-max gap-10 whitespace-nowrap font-display text-xl font-bold uppercase sm:text-2xl">
            {[...marquee, ...marquee].map((s, i) => <span key={i} className="flex items-center gap-10">{s}<span className="h-2 w-2 rotate-45 bg-ink" /></span>)}
          </div>
        </div>
      )}

      <div className="container-x mt-14 grid gap-5 lg:grid-cols-3">
        {CATS.map((c, ci) => {
          const list = skills.filter((s) => s.category === c.key);
          if (!list.length) return null;
          return (
            <motion.div key={c.key} className="card relative overflow-hidden p-6 sm:p-8"
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: ci * 0.1, duration: 0.7, ease }}>
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-lime/10 text-lime"><c.icon className="h-5 w-5" /></span>
                <h3 className="font-display text-lg font-bold">{t(c.label as UIKey)}</h3>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2">
                {list.map((s, i) => (
                  <motion.li key={s.id} className="rounded-full border border-white/10 bg-ink/60 px-3.5 py-2 text-sm transition hover:border-lime/50 hover:text-lime"
                    initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.05 }}>
                    {tr(s.name)}
                  </motion.li>
                ))}
              </ul>
              <span className="absolute -bottom-6 -end-2 font-display text-[7rem] font-bold leading-none text-white/[0.03]" aria-hidden="true">0{ci + 1}</span>
            </motion.div>
          );
        })}
      </div>

      <div className="container-x mt-20 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        {personal_skills.length > 0 && (
          <div>
            <h3 className="eyebrow">{t('personal_title')}</h3>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {personal_skills.map((s, i) => (
                <motion.li key={s.id} className="group flex items-center gap-4 rounded-2xl border border-white/8 bg-navy/50 p-4 transition hover:border-lime/40"
                  initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05, duration: 0.5 }}>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/5 text-lime transition group-hover:bg-lime group-hover:text-ink">
                    <Icon name={s.icon} className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-medium">{tr(s.name)}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        )}
        {languages.length > 0 && (
          <div>
            <h3 className="eyebrow">{t('languages_title')}</h3>
            <ul className="mt-6 grid grid-cols-2 gap-3">
              {languages.map((l, i) => (
                <motion.li key={l.id} className="relative overflow-hidden rounded-2xl border border-white/8 bg-gradient-to-br from-navy to-ink p-5"
                  initial={{ opacity: 0, rotateY: -20 }} whileInView={{ opacity: 1, rotateY: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.6 }}>
                  <p className="font-display text-2xl font-bold text-white/90">{l.native_name}</p>
                  <p className="mt-3 text-sm font-semibold">{tr(l.name)}</p>
                  <p className="text-xs text-lime">{tr(l.level)}</p>
                </motion.li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
