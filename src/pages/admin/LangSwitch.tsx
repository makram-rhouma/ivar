import { Languages } from 'lucide-react';
import { useT } from './i18n';

/** EN ⇄ AR toggle; shares the site's language setting. */
export function LangSwitch({ className = '' }: { className?: string }) {
  const { lang, setLang } = useT();
  return (
    <button type="button" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')} lang={lang === 'ar' ? 'en' : 'ar'}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full bg-white/5 px-4 text-sm font-medium text-white hover:bg-white/10 ${className}`}>
      <Languages className="h-4 w-4 text-lime" />{lang === 'ar' ? 'English' : 'العربية'}
    </button>
  );
}
