import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { LANGS, RTL, UI, pick, pickList, type Lang, type UIKey } from './ui';

function initialLang(): Lang {
  const q = new URLSearchParams(location.search).get('lang');
  const saved = q ?? localStorage.getItem('lang');
  return LANGS.includes(saved as Lang) ? (saved as Lang) : 'en';
}

interface Ctx { lang: Lang; rtl: boolean; setLang: (l: Lang) => void; t: (k: UIKey) => string; tr: (v?: Record<string, string>) => string; trl: (v?: Record<string, string[]>) => string[] }
const LanguageContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = RTL[lang] ? 'rtl' : 'ltr';
  }, [lang]);
  const setLang = useCallback((l: Lang) => { localStorage.setItem('lang', l); setLangState(l); }, []);
  const value: Ctx = {
    lang, rtl: RTL[lang], setLang,
    t: (k) => UI[lang][k],
    tr: (v) => pick(v, lang),
    trl: (v) => pickList(v, lang),
  };
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const c = useContext(LanguageContext);
  if (!c) throw new Error('useLang outside LanguageProvider');
  return c;
}
