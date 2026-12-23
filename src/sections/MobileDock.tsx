import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { ArrowRight, Award, Briefcase, Dumbbell, Home, Images, Languages, LayoutGrid, LockKeyhole, Mail, Sparkles, User, X } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import type { UIKey } from '../i18n/ui';

const DOCK: { id: string; label: UIKey; icon: typeof Home }[] = [
  { id: 'home', label: 'nav_home', icon: Home },
  { id: 'about', label: 'nav_about', icon: User },
  { id: 'experience', label: 'nav_experience', icon: Briefcase },
  { id: 'certifications', label: 'dock_certs', icon: Award },
];
const MORE: { id: string; label: UIKey; icon: typeof Home }[] = [
  { id: 'coaching', label: 'nav_coaching', icon: Dumbbell },
  { id: 'skills', label: 'nav_skills', icon: Sparkles },
  { id: 'gallery', label: 'nav_gallery', icon: Images },
  { id: 'contact', label: 'nav_contact', icon: Mail },
];

export function MobileDock({ active }: { active: string }) {
  const { t, lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const moreActive = MORE.some((m) => m.id === active);
  const go = (id: string) => { setOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <nav aria-label="Mobile" className="fixed inset-x-3 z-50 mx-auto max-w-md" style={{ bottom: 'calc(12px + env(safe-area-inset-bottom))' }}>
        <ul className="grid grid-cols-5 rounded-[26px] border border-white/10 bg-navy/75 p-1.5 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl">
          {[...DOCK, { id: '__more', label: 'nav_more' as UIKey, icon: LayoutGrid }].map((item) => {
            const isActive = item.id === '__more' ? moreActive || open : active === item.id && !open;
            const Ico = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => (item.id === '__more' ? setOpen((o) => !o) : go(item.id))}
                  aria-current={isActive && item.id !== '__more' ? 'true' : undefined}
                  aria-expanded={item.id === '__more' ? open : undefined}
                  className="relative flex min-h-14 w-full flex-col items-center justify-center gap-1 rounded-[20px] text-[10.5px] font-medium"
                >
                  {isActive && <motion.span layoutId="dock-pill" className="absolute inset-0 rounded-[20px] bg-lime/12 ring-1 ring-lime/30" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                  <motion.span animate={{ y: isActive ? -1 : 0, scale: isActive ? 1.1 : 1 }} className={`relative ${isActive ? 'text-lime' : 'text-soft'}`}>
                    <Ico className="h-5 w-5" />
                  </motion.span>
                  <span className={`relative max-w-full truncate px-1 ${isActive ? 'text-white' : 'text-soft'}`}>{t(item.label)}</span>
                  {isActive && <motion.span layoutId="dock-dot" className="absolute -top-1 h-1 w-6 rounded-full bg-lime shadow-[0_0_12px] shadow-lime" />}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div className="fixed inset-0 z-40 bg-ink/70 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
            <motion.div
              role="dialog" aria-modal="true" aria-label={t('nav_more')}
              className="fixed inset-x-0 bottom-0 z-40 rounded-t-[32px] border-t border-white/10 bg-navy px-5 pt-3"
              style={{ paddingBottom: 'calc(108px + env(safe-area-inset-bottom))' }}
              initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              drag="y" dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0, bottom: 0.6 }}
              onDragEnd={(_, i) => (i.offset.y > 100 || i.velocity.y > 500) && setOpen(false)}
            >
              <div className="mx-auto mb-5 h-1.5 w-12 rounded-full bg-white/20" aria-hidden="true" />
              <div className="mb-4 flex items-center justify-between">
                <p className="eyebrow">{t('nav_more')}</p>
                <button onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full bg-white/5" aria-label={t('close')}><X className="h-5 w-5" /></button>
              </div>
              <ul className="grid grid-cols-2 gap-3">
                {MORE.map((m, i) => (
                  <motion.li key={m.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i + 0.1 }}>
                    <button onClick={() => go(m.id)}
                      className={`flex min-h-20 w-full flex-col items-start justify-between gap-3 rounded-2xl border p-4 text-start transition active:scale-[0.97] ${active === m.id ? 'border-lime/50 bg-lime/10' : 'border-white/8 bg-ink/50'}`}>
                      <m.icon className="h-5 w-5 text-lime" />
                      <span className="font-display text-sm font-semibold">{t(m.label)}</span>
                    </button>
                  </motion.li>
                ))}
              </ul>
              <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
                className="mt-3 flex min-h-14 w-full items-center justify-between rounded-2xl border border-white/8 bg-ink/50 px-4">
                <span className="flex items-center gap-3 text-sm"><Languages className="h-5 w-5 text-lime" />{t('language')}</span>
                <span className="flex rounded-full bg-white/5 p-1 text-xs font-semibold">
                  <span className={`rounded-full px-3 py-1.5 ${lang === 'en' ? 'bg-lime text-ink' : 'text-soft'}`}>EN</span>
                  <span className={`rounded-full px-3 py-1.5 ${lang === 'ar' ? 'bg-lime text-ink' : 'text-soft'}`}>عربي</span>
                </span>
              </button>
              <motion.a href="/admin" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
                className="group relative mt-3 flex min-h-16 items-center gap-3 overflow-hidden rounded-2xl border border-lime/25 bg-gradient-to-r from-lime/15 via-lime/5 to-transparent px-4 transition active:scale-[0.98] rtl:bg-gradient-to-l">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-lime text-ink shadow-[0_8px_24px_-8px] shadow-lime"><LockKeyhole className="h-5 w-5" /></span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-sm font-semibold">{t('admin_login')}</span>
                  <span className="block truncate text-xs text-soft">{t('admin_hint')}</span>
                </span>
                <ArrowRight className="h-5 w-5 text-lime transition group-active:translate-x-1 rtl:-scale-x-100" />
              </motion.a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
