import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { SocialIcon } from '../components/SocialIcon';
import { Logo } from '../components/Logo';
import { useLang } from '../i18n/LanguageContext';
import { useContent } from '../hooks/usePortfolio';
import { SECTIONS } from './nav';

export function Footer() {
  const { t, tr } = useLang();
  const { settings, social_links } = useContent().data;
  const socials = social_links.filter((s) => /^https:\/\/.+/.test(s.url));
  const c = settings.contact;
  return (
    <footer className="relative border-t border-white/8 bg-navy/60 pt-16">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lime to-transparent" aria-hidden="true" />
      <div className="container-x grid gap-10 pb-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_auto]">
        <div>
          <Logo name={tr(settings.general.name)} />
          <p className="mt-4 max-w-xs text-sm text-soft">{tr(settings.general.title)}</p>
        </div>
        <nav aria-label={t('footer_nav')}>
          <p className="eyebrow">{t('footer_nav')}</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-soft">
            {SECTIONS.map((s) => <li key={s.id}><a href={`#${s.id}`} className="inline-block py-1 hover:text-lime">{t(s.label)}</a></li>)}
          </ul>
        </nav>
        <div>
          <p className="eyebrow">{t('footer_contact')}</p>
          <ul className="mt-4 space-y-3 text-sm text-soft">
            <li><a href={`tel:${c.phone.replace(/[^\d+]/g, '')}`} className="flex items-center gap-2 hover:text-lime"><Phone className="h-4 w-4 text-lime" /><span dir="ltr">{c.phone}</span></a></li>
            <li><a href={`mailto:${c.email}`} className="flex items-center gap-2 break-all hover:text-lime"><Mail className="h-4 w-4 shrink-0 text-lime" />{c.email}</a></li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-lime" />{tr(c.location)}</li>
          </ul>
        </div>
        {socials.length > 0 && (
          <div>
            <p className="eyebrow">{t('footer_follow')}</p>
            <ul className="mt-4 flex gap-2">
              {socials.map((s) => (
                <li key={s.id}><a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.platform} className="grid h-11 w-11 place-items-center rounded-full border border-white/10 hover:border-lime hover:text-lime"><SocialIcon platform={s.platform} /></a></li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="border-t border-white/8">
        <div className="container-x flex flex-wrap items-center justify-between gap-4 py-6 text-xs text-soft">
          <p>© {new Date().getFullYear()} {tr(settings.general.name)}. {t('rights')}</p>
          <a href="#home" className="flex min-h-11 items-center gap-2 hover:text-lime"><ArrowUp className="h-4 w-4" />{t('back_top')}</a>
        </div>
      </div>
    </footer>
  );
}
