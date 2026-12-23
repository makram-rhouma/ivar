import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { Img } from '../components/Img';
import { SectionHeading } from '../components/Reveal';
import { useLang } from '../i18n/LanguageContext';
import { useContent } from '../hooks/usePortfolio';
import type { UIKey } from '../i18n/ui';
import type { GalleryItem } from '../types/content';

/** YouTube/Vimeo links become embeds; anything else is treated as a direct video file. */
export function embedUrl(url: string) {
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1`;
  const vm = url.match(/vimeo\.com\/(\d+)/);
  if (vm) return `https://player.vimeo.com/video/${vm[1]}?autoplay=1`;
  return null;
}

function Media({ item, full }: { item: GalleryItem; full?: boolean }) {
  const { tr } = useLang();
  if (item.media_type === 'video' && full) {
    const src = item.video_url || item.media_url;
    const embed = embedUrl(src);
    return embed
      ? <iframe src={embed} title={tr(item.caption)} className="aspect-video w-full rounded-2xl" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
      : <video src={src} controls autoPlay playsInline className="max-h-[75vh] w-full rounded-2xl bg-black" />;
  }
  if (item.media_type === 'video' && !item.media_url) return <div className="aspect-video w-full bg-gradient-to-br from-navy to-ink" />;
  return <Img src={item.media_url} alt={tr(item.alt) || tr(item.caption)} sizes={full ? '90vw' : '(min-width:1024px) 33vw, 50vw'}
    className={full ? 'max-h-[75vh] w-auto max-w-full rounded-2xl object-contain' : 'w-full object-cover transition duration-700 group-hover:scale-105'} />;
}

export function Gallery() {
  const { t, tr, rtl } = useLang();
  const { data } = useContent();
  const items = data.gallery_items;
  const [cat, setCat] = useState('all');
  const [open, setOpen] = useState<number | null>(null);
  const cats = useMemo(() => ['all', ...new Set(items.map((g) => g.category))], [items]);
  const shown = cat === 'all' ? items : items.filter((g) => g.category === cat);
  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + shown.length) % shown.length)), [shown.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') step(rtl ? -1 : 1);
      if (e.key === 'ArrowLeft') step(rtl ? 1 : -1);
    };
    document.body.style.overflow = 'hidden';
    addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; removeEventListener('keydown', onKey); };
  }, [open, step, rtl]);

  if (!items.length) return null;
  const current = open !== null ? shown[open] : null;

  return (
    <section id="gallery" className="relative bg-navy/40 py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading eyebrow={t('gallery_eyebrow')} title={t('gallery_title')} sub={tr(data.settings.gallery?.note)} />
        <div className="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0" role="tablist">
          {cats.map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
              className={`relative min-h-11 shrink-0 rounded-full px-5 text-sm font-medium transition ${cat === c ? 'text-ink' : 'bg-white/5 text-soft hover:text-white'}`}>
              {cat === c && <motion.span layoutId="gal-pill" className="absolute inset-0 rounded-full bg-lime" />}
              <span className="relative">{c === 'all' ? t('all') : t(`gcat_${c}` as UIKey)}</span>
            </button>
          ))}
        </div>
        <motion.ul layout className="mt-8 columns-2 gap-3 sm:gap-4 lg:columns-3">
          <AnimatePresence mode="popLayout">
            {shown.map((g, i) => (
              <motion.li key={g.id} layout initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.4 }}
                className="mb-3 break-inside-avoid sm:mb-4">
                <button onClick={() => setOpen(i)} className="group relative block w-full overflow-hidden rounded-2xl text-start" aria-label={tr(g.caption)}>
                  <Media item={g} />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/0 to-transparent" />
                  {g.media_type === 'video' && <span className="absolute inset-0 grid place-items-center"><span className="grid h-14 w-14 place-items-center rounded-full bg-lime text-ink"><Play className="h-6 w-6" /></span></span>}
                  <span className="absolute inset-x-0 bottom-0 p-3 text-xs font-medium sm:p-4 sm:text-sm">{tr(g.caption)}</span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      <AnimatePresence>
        {current && (
          <motion.div className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-ink/95 p-4 backdrop-blur-md" role="dialog" aria-modal="true" aria-label={tr(current.caption)}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <button className="absolute end-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-white/10" onClick={() => setOpen(null)} aria-label={t('close')} autoFocus><X /></button>
            <motion.div key={current.id} className="flex max-w-5xl flex-col items-center" onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35 }}
              drag={current.media_type === 'image' ? 'x' : false} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.4}
              onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 80) step((info.offset.x < 0) !== rtl ? 1 : -1); }}>
              <Media item={current} full />
              <p className="mt-4 text-center text-sm text-soft">{tr(current.caption)}</p>
            </motion.div>
            {shown.length > 1 && (
              <div className="absolute inset-x-4 bottom-6 flex justify-between sm:inset-x-6 sm:bottom-auto sm:top-1/2" onClick={(e) => e.stopPropagation()}>
                <button className="grid h-12 w-12 place-items-center rounded-full bg-white/10 hover:bg-lime hover:text-ink" onClick={() => step(-1)} aria-label="Previous"><ChevronLeft className="rtl:-scale-x-100" /></button>
                <button className="grid h-12 w-12 place-items-center rounded-full bg-white/10 hover:bg-lime hover:text-ink" onClick={() => step(1)} aria-label="Next"><ChevronRight className="rtl:-scale-x-100" /></button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
