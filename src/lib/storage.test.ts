import { expect, test } from 'vitest';
import { pathFromUrl, validateFile } from './storage';

test('only bucket URLs map to storage paths', () => {
  expect(pathFromUrl('https://x.supabase.co/storage/v1/object/public/portfolio-media/gallery/a%20b.webp')).toBe('gallery/a b.webp');
  expect(pathFromUrl('https://images.unsplash.com/photo-1?w=1')).toBeNull();
});

test('validates type and size per media kind', () => {
  const f = (type: string, size: number) => ({ type, size }) as File;
  expect(validateFile(f('image/png', 1000), 'image')).toBeNull();
  expect(validateFile(f('application/pdf', 1000), 'image')).toMatch(/Unsupported/);
  expect(validateFile(f('application/pdf', 11 * 1048576), 'pdf')).toMatch(/too large/);
  expect(validateFile(f('video/mp4', 1000), 'image_video')).toBeNull();
});
