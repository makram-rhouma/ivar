import { useRef, useState } from 'react';
import { Check, FileText, Link2, Loader2, Trash2, Upload, Video } from 'lucide-react';
import { ICONS } from '../../components/Icon';
import { SocialIcon } from '../../components/SocialIcon';
import { ACCEPT, uploadFile } from '../../lib/storage';
import { useT, type T } from './i18n';
import type { Field } from './schema';
import { useAdminUI } from './ui';

type V = Record<string, unknown>;
const BRAND: Record<string, string> = { linkedin: 'LinkedIn', youtube: 'YouTube', tiktok: 'TikTok', x: 'X' };
const LANGS = [{ code: 'en', label: 'EN', dir: 'ltr' }, { code: 'ar', label: 'AR', dir: 'rtl' }] as const;

function Label({ f, htmlFor }: { f: Field; htmlFor?: string }) {
  const { t } = useT();
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium">
      {t(f.label)}{f.required && <span className="text-lime"> *</span>}
      {f.help && <span className="mt-0.5 block text-xs font-normal text-soft">{t(f.help)}</span>}
    </label>
  );
}

function MediaField({ f, value, onChange, folder, onUploaded }: { f: Field; value: string; onChange: (v: string) => void; folder: string; onUploaded: (url: string) => void }) {
  const { toast } = useAdminUI();
  const { t } = useT();
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const isPdf = /\.pdf($|\?)/i.test(value);
  const isVideo = /\.(mp4|webm)($|\?)/i.test(value);

  async function pick(file?: File) {
    if (!file) return;
    setBusy(true);
    try {
      const url = await uploadFile(file, f.media ?? 'image', folder);
      onUploaded(url);
      onChange(url);
      toast(t('File uploaded — save to apply.'));
    } catch (e) {
      toast((e as Error).message, 'error');
    } finally {
      setBusy(false);
      if (input.current) input.current.value = '';
    }
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-ink/40 p-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="grid aspect-video w-full shrink-0 place-items-center overflow-hidden rounded-xl bg-white/5 sm:w-44">
          {!value ? <Upload className="h-6 w-6 text-soft" />
            : isPdf ? <a href={value} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-1 text-xs text-lime"><FileText className="h-8 w-8" />{t('Open PDF')}</a>
            : isVideo ? <Video className="h-8 w-8 text-lime" />
            : <img src={value.includes('images.unsplash.com') ? `${value}&w=400` : value} alt="" className="h-full w-full object-cover" />}
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <input ref={input} type="file" accept={ACCEPT[f.media ?? 'image']} className="hidden" onChange={(e) => pick(e.target.files?.[0])} />
          <div className="grid grid-cols-2 gap-2">
            <button type="button" onClick={() => input.current?.click()} disabled={busy} className="btn-lime min-h-11 px-3 text-xs">
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}{t(value ? 'Replace' : 'Upload')}
            </button>
            <button type="button" onClick={() => onChange('')} disabled={!value || busy} className="btn-ghost min-h-11 px-3 text-xs"><Trash2 className="h-4 w-4" />{t('Remove')}</button>
          </div>
          <div className="relative">
            <Link2 className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-soft" />
            <input type="url" value={value} onChange={(e) => onChange(e.target.value)} placeholder={t('…or paste a URL')} className="field py-2.5 ps-9 text-xs" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Tappable cards instead of a native <select>: readable on phones and styled like the rest of the CMS. */
function OptionPicker({ f, value, onChange }: { f: Field; value: string; onChange: (v: string) => void }) {
  const { t } = useT();
  const iconOnly = f.key === 'icon';
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium">{t(f.label)}{f.help && <span className="mt-0.5 block text-xs font-normal text-soft">{t(f.help)}</span>}</legend>
      <div role="radiogroup" className={`grid gap-2 ${iconOnly ? 'grid-cols-6 sm:grid-cols-8' : 'grid-cols-2 sm:grid-cols-3'}`}>
        {f.options!.map((o) => {
          const on = o === value;
          const Lucide = ICONS[o];
          const icon = Lucide ? <Lucide className="h-5 w-5" /> : f.key === 'platform' ? <SocialIcon platform={o} className="h-5 w-5" /> : null;
          return (
            <button key={o} type="button" role="radio" aria-checked={on} aria-label={iconOnly ? o : undefined} title={iconOnly ? o : undefined} onClick={() => onChange(o)}
              className={`relative flex min-h-12 items-center gap-2.5 rounded-xl border text-sm transition active:scale-[0.97] ${iconOnly ? 'aspect-square justify-center' : 'px-3 text-start'} ${on ? 'border-lime bg-lime/12 text-white shadow-[0_0_0_1px] shadow-lime/40' : 'border-white/10 bg-ink/40 text-soft hover:border-white/25 hover:text-white'}`}>
              {icon && <span className={on ? 'text-lime' : ''}>{icon}</span>}
              {!iconOnly && <span className="min-w-0 flex-1 truncate capitalize">{BRAND[o] ?? t(o)}</span>}
              {on && <Check className={`h-4 w-4 shrink-0 text-lime ${iconOnly ? 'absolute end-1 top-1 h-3 w-3' : ''}`} />}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function FieldInput({ f, values, setValue, folder, onUploaded }: { f: Field; values: V; setValue: (k: string, v: unknown) => void; folder: string; onUploaded: (url: string) => void }) {
  const { t } = useT();
  const v = values[f.key];
  const id = `f-${f.key}`;
  switch (f.type) {
    case 'text': case 'url':
      return <div><Label f={f} htmlFor={id} /><input id={id} type={f.type === 'url' ? 'url' : 'text'} value={(v as string) ?? ''} onChange={(e) => setValue(f.key, e.target.value)} className="field" /></div>;
    case 'textarea':
      return <div><Label f={f} htmlFor={id} /><textarea id={id} rows={4} value={(v as string) ?? ''} onChange={(e) => setValue(f.key, e.target.value)} className="field" /></div>;
    case 'bool':
      return (
        <label className="flex min-h-12 cursor-pointer items-center justify-between gap-4 rounded-xl border border-white/10 bg-ink/40 px-4">
          <span className="text-sm font-medium">{t(f.label)}</span>
          <input type="checkbox" checked={!!v} onChange={(e) => setValue(f.key, e.target.checked)} className="peer sr-only" />
          <span className="relative h-7 w-12 shrink-0 rounded-full bg-white/15 transition peer-checked:bg-lime peer-focus-visible:ring-2 peer-focus-visible:ring-lime after:absolute after:start-1 after:top-1 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition peer-checked:after:translate-x-5 rtl:peer-checked:after:-translate-x-5" />
        </label>
      );
    case 'select':
      return <OptionPicker f={f} value={(v as string) ?? ''} onChange={(o) => setValue(f.key, o)} />;
    case 'media':
      return <div><Label f={f} /><MediaField f={f} value={(v as string) ?? ''} onChange={(x) => setValue(f.key, x)} folder={folder} onUploaded={onUploaded} /></div>;
    default: {
      // i18n, i18n_textarea, i18n_list: one input per language, stacked so phones get full width
      const obj = (v ?? {}) as Record<string, string | string[]>;
      return (
        <fieldset>
          <legend className="mb-2 text-sm font-medium">{t(f.label)}{f.required && <span className="text-lime"> *</span>}</legend>
          <div className="grid gap-2 md:grid-cols-2">
            {LANGS.map((l) => {
              const raw = obj[l.code];
              const text = Array.isArray(raw) ? raw.join('\n') : (raw ?? '');
              const update = (s: string) => setValue(f.key, { ...obj, [l.code]: f.type === 'i18n_list' ? s.split('\n') : s });
              return (
                <div key={l.code} className="relative">
                  <span className="pointer-events-none absolute end-2 top-2 rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-bold text-soft">{l.label}</span>
                  {f.type === 'i18n'
                    ? <input aria-label={`${t(f.label)} (${l.label})`} dir={l.dir} lang={l.code} value={text} onChange={(e) => update(e.target.value)} className="field pe-12" />
                    : <textarea aria-label={`${t(f.label)} (${l.label})`} dir={l.dir} lang={l.code} rows={f.type === 'i18n_list' ? 6 : 5} value={text} onChange={(e) => update(e.target.value)} className="field pe-12" />}
                </div>
              );
            })}
          </div>
        </fieldset>
      );
    }
  }
}

/** Drop blank lines from list fields and check required fields before saving. */
export function prepare(fields: Field[], values: V, t: T): { data: V; error?: string } {
  const data = { ...values };
  for (const f of fields) {
    if (f.type === 'i18n_list') {
      const o = (data[f.key] ?? {}) as Record<string, string[]>;
      data[f.key] = Object.fromEntries(Object.entries(o).map(([k, arr]) => [k, (arr ?? []).map((s) => s.trim()).filter(Boolean)]));
    }
    if (f.required) {
      const val = data[f.key];
      const empty = typeof val === 'string' ? !val.trim() : !(val as Record<string, string>)?.en?.trim();
      if (empty) return { data, error: t(f.type.startsWith('i18n') ? '{label} is required (at least in English).' : '{label} is required.', { label: t(f.label) }) };
    }
    if (f.type === 'url' && data[f.key] && !/^https:\/\//.test(String(data[f.key]))) return { data, error: t('{label} must start with https://', { label: t(f.label) }) };
  }
  return { data };
}

/** Media URLs held by a record, for cleaning up storage on replace/delete. */
export const mediaUrls = (fields: Field[], values: V) => fields.filter((f) => f.type === 'media').map((f) => String(values[f.key] ?? '')).filter(Boolean);
