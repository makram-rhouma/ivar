import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

/** null when env vars are missing: the public site then runs on bundled CV content. */
export const supabase = url && key && !key.startsWith('YOUR_') ? createClient(url, key) : null;
export const BUCKET = 'portfolio-media';
