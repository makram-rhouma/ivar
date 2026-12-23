import { motion } from 'motion/react';
import { BadgeCheck, CalendarDays, Globe, Trophy } from 'lucide-react';
import { Counter } from '../components/Counter';
import { ease } from '../components/Reveal';
import { useLang } from '../i18n/LanguageContext';
import { useContent } from '../hooks/usePortfolio';

const ICONS = [Trophy, BadgeCheck, CalendarDays, Globe];

export function Snapshot() {
  const { t, tr } = useLang();
  const s = useContent().data.settings.stats;
  const items = ([1, 2, 3, 4] as const).map((n) => ({
    value: s[`s${n}_value`], suffix: tr(s[`s${n}_suffix`]), label: tr(s[`s${n}_label`]),
  }));
  return (
    <section aria-label={t('snapshot')} className="container-x relative z-10 -mt-6 lg:-mt-12">
      <div className="grid grid-cols-2 overflow-hidden rounded-3xl border border-white/10 bg-navy/80 backdrop-blur-xl lg:grid-cols-4">
        {items.map((it, i) => {
          const Ico = ICONS[i];
          return (
            <motion.div key={i} className="group relative border-white/8 p-5 sm:p-7 [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0 [&:nth-child(odd)]:border-e lg:[&:not(:last-child)]:border-e"
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.7, ease }}>
              <Ico className="h-6 w-6 text-lime transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110" />
              <p className="mt-4 flex flex-wrap items-baseline gap-x-2 font-display">
                <span className="text-3xl font-bold sm:text-5xl"><Counter value={it.value} /></span>
                {it.suffix && <span className="text-sm font-semibold text-lime sm:text-lg">{it.suffix}</span>}
              </p>
              <p className="mt-2 text-xs leading-snug text-soft sm:text-sm">{it.label}</p>
              <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-lime transition-transform duration-500 group-hover:scale-x-100 rtl:origin-right" />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
