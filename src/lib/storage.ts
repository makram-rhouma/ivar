import { BUCKET, supabase } from './supabase';
import type { MediaKind } from '../pages/admin/schema';

const TYPES: Record<string, { mime: RegExp; max: number }> = {
  image: { mime: /^image\/(jpeg|png|webp|avif|gif)$/, max: 15 * 1024 * 1024 },
  pdf: { mime: /^application\/pdf$/, max: 10 * 1024 * 1024 },
  video: { mime: /^video\/(mp4|webm)$/, max: 50 * 1024 * 1024 },
};
export const ACCEPT: Record<MediaKind, string> = {
  image: 'image/jpeg,image/png,image/webp,image/avif,image/gif', pdf: 'application/pdf', video: 'video/mp4,video/webm',
  image_pdf: 'image/*,application/pdf', image_video: 'image/*,video/mp4,video/webm',
};

export function validateFile(file: File, kind: MediaKind): string | null {
  const allowed = kind.split('_').map((k) => TYPES[k]);
  const match = allowed.find((t) => t.mime.test(file.type));
  if (!match) return `Unsupported file type (${file.type || 'unknown'}).`;
  if (file.size > match.max) return `File is too large (max ${Math.round(match.max / 1048576)} MB).`;
  return null;
}

/** Resize to ≤2000px and re-encode as WebP; keeps the original when that is not smaller (or for GIFs). */
async function compress(file: File): Promise<Blob> {
  if (!/^image\/(jpeg|png|webp|avif)$/.test(file.type)) return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext('2d')!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/webp', 0.82));
    return blob && blob.size < file.size ? blob : file;
  } catch {
    return file;
  }
}

export async function uploadFile(file: File, kind: MediaKind, folder: string): Promise<string> {
  if (!supabase) throw new Error('Supabase is not configured.');
  const err = validateFile(file, kind);
  if (err) throw new Error(err);
  const body = await compress(file);
  const ext = body.type === 'image/webp' ? 'webp' : (file.name.split('.').pop() || 'bin').toLowerCase().replace(/[^a-z0-9]/g, '');
  const path = `${folder}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from(BUCKET).upload(path, body, { contentType: body.type || file.type, cacheControl: '31536000' });
  if (error) throw error;
  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

/** Storage path for URLs inside our bucket; null for external links (Unsplash, YouTube…). */
export function pathFromUrl(url: string) {
  const part = url?.split(`/storage/v1/object/public/${BUCKET}/`)[1];
  return part ? decodeURIComponent(part.split('?')[0]) : null;
}

export async function removeFiles(urls: string[]) {
  const paths = urls.map(pathFromUrl).filter((p): p is string => !!p);
  if (supabase && paths.length) await supabase.storage.from(BUCKET).remove(paths);
}
