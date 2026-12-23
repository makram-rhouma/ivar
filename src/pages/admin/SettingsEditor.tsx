import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { Eye, Loader2, Save } from 'lucide-react';
import defaults from '../../content/defaults.json';
import { useT } from './i18n';
import { supabase } from '../../lib/supabase';
import { removeFiles } from '../../lib/storage';
import { FieldInput, mediaUrls, prepare } from './fields';
import { SETTINGS } from './schema';
import { useAdminUI } from './ui';

type V = Record<string, unknown>;
const D = defaults.settings as unknown as Record<string, V>;

export default function SettingsEditor() {
  const { slug } = useParams();
  const page = SETTINGS.find((s) => s.slug === slug);
  const { toast } = useAdminUI();
  const { t } = useT();
  const [values, setValues] = useState<Record<string, V> | null>(null);
  const [original, setOriginal] = useState<Record<string, V>>({});
  const [uploaded, setUploaded] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!page) return;
    setValues(null);
    const keys = page.blocks.map((b) => b.key);
    supabase!.from('site_settings').select('key,value').in('key', keys).then(({ data, error }) => {
      if (error) toast(error.message, 'error');
      const v = Object.fromEntries(keys.map((k) => [k, { ...(D[k] ?? {}), ...(data?.find((r) => r.key === k)?.value ?? {}) }]));
      setValues(v); setOriginal(structuredClone(v));
    });
  }, [page, toast]);

  if (!page) return <p className="text-soft">{t('Unknown settings page.')}</p>;
  // Switching settings pages reuses this component: wait until values belong to the new page.
  if (!values || page.blocks.some((b) => !values[b.key])) return <div className="grid place-items-center py-20"><Loader2 className="h-6 w-6 animate-spin text-lime" /></div>;

  async function save() {
    const rows = [];
    for (const b of page!.blocks) {
      const { data, error } = prepare(b.fields, values![b.key], t);
      if (error) { toast(error, 'error'); return; }
      rows.push({ key: b.key, value: data });
    }
    setSaving(true);
    const { error } = await supabase!.from('site_settings').upsert(rows);
    setSaving(false);
    if (error) { toast(error.message, 'error'); return; }
    const all = page!.blocks.flatMap((b) => b.fields);
    const kept = page!.blocks.flatMap((b) => mediaUrls(b.fields, values![b.key]));
    await removeFiles([...uploaded, ...page!.blocks.flatMap((b) => mediaUrls(all, original[b.key] ?? {}))].filter((u) => !kept.includes(u)));
    setUploaded([]); setOriginal(structuredClone(values!));
    toast(t('Saved — changes are live.'));
  }

  return (
    <div className="space-y-6">
      {page.blocks.map((b) => (
        <section key={b.key} className="card space-y-5 p-4 sm:p-6">
          {b.title && <h2 className="font-display text-lg font-bold">{t(b.title)}</h2>}
          {b.fields.map((f) => (
            <FieldInput key={f.key} f={f} values={values[b.key]} folder="site" onUploaded={(u) => setUploaded((x) => [...x, u])}
              setValue={(k, v) => setValues((s) => ({ ...s!, [b.key]: { ...s![b.key], [k]: v } }))} />
          ))}
        </section>
      ))}
      <div className="sticky bottom-3 z-10 flex gap-2 rounded-2xl border border-white/10 bg-navy/90 p-2 backdrop-blur-xl" style={{ marginBottom: 'env(safe-area-inset-bottom)' }}>
        <a href="/" target="_blank" className="btn-ghost min-h-12 flex-1"><Eye className="h-4 w-4" />{t('View site')}</a>
        <button onClick={save} disabled={saving} className="btn-lime min-h-12 flex-[2]">{saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}{t('Save changes')}</button>
      </div>
    </div>
  );
}
