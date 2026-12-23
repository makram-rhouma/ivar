import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import defaults from '../content/defaults.json';
import { supabase } from '../lib/supabase';
import type { Portfolio, Settings } from '../types/content';

export const CONTENT_TABLES = ['services', 'experiences', 'certifications', 'skills', 'personal_skills', 'languages', 'gallery_items', 'social_links'] as const;

const withMeta = <T extends object>(rows: T[], table: string) => rows.map((r, i) => ({ id: `${table}-${i}`, sort_order: i, is_published: true, ...r }));

export const fallback = {
  settings: defaults.settings,
  ...Object.fromEntries(CONTENT_TABLES.map((t) => [t, withMeta((defaults as unknown as Record<string, object[]>)[t], t)])),
} as unknown as Portfolio;

/** DB settings win key by key; anything missing falls back to the CV defaults. */
function mergeSettings(rows: { key: string; value: Record<string, unknown> }[]): Settings {
  const out = structuredClone(defaults.settings) as Record<string, Record<string, unknown>>;
  for (const { key, value } of rows) out[key] = { ...(out[key] ?? {}), ...value };
  return out as unknown as Settings;
}

async function load(preview: boolean): Promise<Portfolio> {
  if (!supabase) return fallback;
  const db = supabase;
  try {
    const [s, ...rest] = await Promise.all([
      db.from('site_settings').select('key,value'),
      ...CONTENT_TABLES.map((t) => {
        const q = db.from(t).select('*').order('sort_order');
        return preview ? q : q.eq('is_published', true);
      }),
    ]);
    const failed = [s, ...rest].find((r) => r.error);
    if (failed) throw failed.error;
    return { settings: mergeSettings(s.data ?? []), ...Object.fromEntries(CONTENT_TABLES.map((t, i) => [t, rest[i].data ?? []])) } as Portfolio;
  } catch (e) {
    console.warn('Supabase unavailable, showing bundled content.', e);
    return fallback;
  }
}

const ContentContext = createContext<{ data: Portfolio; loading: boolean; preview: boolean }>({ data: fallback, loading: true, preview: false });

export function ContentProvider({ children }: { children: ReactNode }) {
  // Preview only reveals drafts to signed-in admins: RLS hides unpublished rows from everyone else.
  const [preview] = useState(() => new URLSearchParams(location.search).has('preview'));
  const [state, setState] = useState({ data: fallback, loading: true });
  useEffect(() => { load(preview).then((data) => setState({ data, loading: false })); }, [preview]);
  return <ContentContext.Provider value={{ ...state, preview }}>{children}</ContentContext.Provider>;
}

export const useContent = () => useContext(ContentContext);
