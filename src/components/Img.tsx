import type { ImgHTMLAttributes } from 'react';

const WIDTHS = [480, 800, 1200, 1600, 2000];

/** Responsive <img>: Unsplash URLs get a srcset; uploads are already resized to ≤2000px on upload. */
export function Img({ src = '', priority, sizes = '100vw', ...rest }: ImgHTMLAttributes<HTMLImageElement> & { priority?: boolean }) {
  if (!src) return null;
  const resizable = src.includes('images.unsplash.com');
  const sep = src.includes('?') ? '&' : '?';
  return (
    <img
      {...rest}
      src={resizable ? `${src}${sep}w=1200` : src}
      srcSet={resizable ? WIDTHS.map((w) => `${src}${sep}w=${w} ${w}w`).join(', ') : undefined}
      sizes={resizable ? sizes : undefined}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
    />
  );
}
