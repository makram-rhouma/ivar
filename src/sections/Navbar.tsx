import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { useState } from 'react';
import { Languages } from 'lucide-react';
import { Logo } from '../components/Logo';
import { useLang } from '../i18n/LanguageContext';
import { useContent } from '../hooks/usePortfolio';
import { DESKTOP_NAV } from './nav';

export function Navbar({ active }: { active: string }) {
  const { t, tr, lang, setLang } = useLang();
  const { data } = useContent();
  const { scrollY, scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 40));

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'border-b border-white/5 bg-ink/75 backdrop-blur-xl' : 'bg-transparent'}`}>
      <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-20">
        <a href="#home" aria-label="Home"><Logo name={tr(data.settings.general.name)} title={tr(data.settings.general.title)} titleClass="hidden 2xl:block" /></a>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {DESKTOP_NAV.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined}
                  className={`relative block px-3 py-2 text-sm font-medium transition-colors ${active === s.id ? 'text-white' : 'text-soft hover:text-white'}`}>
                  {t(s.label)}
                  {active === s.id && <motion.span layoutId="nav-underline" className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-lime" />}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} lang={lang === 'en' ? 'ar' : 'en'}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-sm font-medium hover:border-lime hover:text-lime"
            aria-label={t('language')}>
            <Languages className="h-4 w-4" />{t('switch_lang')}
          </button>
          <a href="#contact" className="btn-lime hidden min-h-11 lg:inline-flex">{t('contact_me')}</a>
        </div>
      </div>
      <motion.div className="h-0.5 origin-left bg-lime rtl:origin-right" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
    </header>
  );
}
