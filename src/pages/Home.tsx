import { motion } from 'motion/react';
import { useEffect } from 'react';
import { Loader } from '../components/Loader';
import { useContent } from '../hooks/usePortfolio';
import { useActiveSection } from '../hooks/useActiveSection';
import { useLang } from '../i18n/LanguageContext';
import { About } from '../sections/About';
import { Certifications } from '../sections/Certifications';
import { Contact } from '../sections/Contact';
import { Experience } from '../sections/Experience';
import { Footer } from '../sections/Footer';
import { Gallery } from '../sections/Gallery';
import { Hero } from '../sections/Hero';
import { MobileDock } from '../sections/MobileDock';
import { Navbar } from '../sections/Navbar';
import { SECTIONS } from '../sections/nav';
import { Services } from '../sections/Services';
import { Skills } from '../sections/Skills';
import { Snapshot } from '../sections/Snapshot';

function setMeta(sel: string, attr: string, value: string) {
  document.querySelector(sel)?.setAttribute(attr, value);
}

export default function Home() {
  const { data, loading, preview } = useContent();
  const { lang, tr, t } = useLang();
  const active = useActiveSection(SECTIONS.map((s) => s.id));

  useEffect(() => {
    const seo = data.settings.seo;
    document.title = tr(seo.title);
    setMeta('meta[name="description"]', 'content', tr(seo.description));
    setMeta('meta[name="keywords"]', 'content', tr(seo.keywords));
    setMeta('meta[property="og:title"]', 'content', tr(seo.title));
    setMeta('meta[property="og:description"]', 'content', tr(seo.description));
    setMeta('meta[property="og:image"]', 'content', seo.og_image);
    setMeta('meta[property="og:locale"]', 'content', lang === 'ar' ? 'ar_AR' : 'en_US');
    setMeta('link[rel="canonical"]', 'href', lang === 'ar' ? `${seo.canonical}?lang=ar` : seo.canonical);
  }, [data, lang, tr]);

  return (
    <>
      <Loader done={!loading} />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-lime focus:px-4 focus:py-2 focus:text-ink">{t('skip')}</a>
      {preview && <div className="fixed inset-x-0 top-0 z-[55] bg-lime py-1 text-center text-xs font-semibold text-ink">{t('preview_banner')}</div>}
      <Navbar active={active} />
      {/* Re-mount on language change for a soft cross-fade between directions */}
      <motion.main id="main" key={lang} className="pb-dock" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        <Hero />
        <Snapshot />
        <About />
        <Services />
        <Experience />
        <Certifications />
        <Skills />
        <Gallery />
        <Contact />
        <Footer />
      </motion.main>
      <MobileDock active={active} />
    </>
  );
}
