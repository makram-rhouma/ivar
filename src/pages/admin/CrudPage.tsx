import { motion } from 'motion/react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router';
import { ArrowDown, ArrowUp, Eye, EyeOff, Loader2, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useT } from './i18n';
import { supabase } from '../../lib/supabase';
import { removeFiles } from '../../lib/storage';
import { FieldInput, mediaUrls, prepare } from './fields';
import { TABLES } from './schema';
import { Badge, Sheet, useAdminUI } from './ui';

type Row = Record<string, unknown> & { id: string; sort_order: number; is_published: boolean };
const SYSTEM = ['id', 'created_at', 'updated_at'];
const en = (v: unknown) => (typeof v === 'object' && v ? (v as Record<string, string>).en : String(v ?? '')) || '';

export default function CrudPage() {
  const { table = '' } = useParams();
  const cfg = TABLES.find((t) => t.table === table);
  const { toast, confirm } = useAdminUI();
  const { t } = useT();
  const [rows, setRows] = useState<Row[] | null>(null);
  const [filter, setFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [q, setQ] = useState('');
  const [editing, setEditing] = useState<Row | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [uploaded, setUploaded] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    const { data, error } = await supabase!.from(table).select('*').order('sort_order').order('created_at');
    if (error) toast(error.message, 'error');
    setRows((data as Row[]) ?? []);
  }, [table, toast]);
  useEffect(() => { setRows(null); load(); }, [load]);

  const shown = useMemo(() => (rows ?? []).filter((r) =>
    (filter === 'all' || (filter === 'published') === r.is_published) &&
    (!q || JSON.stringify(r).toLowerCase().includes(q.toLowerCase()))), [rows, filter, q]);

  if (!cfg) return <p className="text-soft">{t('Unknown section.')}</p>;
  const original = rows?.find((r) => r.id === editing?.id);

  function openNew() {
    setIsNew(true);
    setEditing({ id: '', sort_order: (rows?.reduce((m, r) => Math.max(m, r.sort_order), -1) ?? -1) + 1, is_published: true, ...structuredClone(cfg!.blank) } as Row);
  }
  async function closeEditor() {
    await removeFiles(uploaded); // discard uploads that were never saved
    setUploaded([]); setEditing(null);
  }
  async function save() {
    if (!editing) return;
    const { data, error: invalid } = prepare(cfg!.fields, editing, t);
    if (invalid) { toast(invalid, 'error'); return; }
    setSaving(true);
    const payload = Object.fromEntries(Object.entries(data).filter(([k]) => !SYSTEM.includes(k)));
    const { error } = isNew ? await supabase!.from(table).insert(payload) : await supabase!.from(table).update(payload).eq('id', editing.id);
    setSaving(false);
    if (error) { toast(error.message, 'error'); return; }
    const kept = mediaUrls(cfg!.fields, data);
    const stale = [...uploaded, ...(original ? mediaUrls(cfg!.fields, original) : [])].filter((u) => !kept.includes(u));
    await removeFiles(stale);
    setUploaded([]); setEditing(null);
    toast(t(isNew ? 'Created.' : 'Saved.'));
    load();
  }
  async function remove(r: Row) {
    if (!(await confirm({ title: t('Delete this item?'), body: t('“{title}” and its uploaded files will be permanently removed.', { title: en(r[cfg!.titleKey]) || t('Untitled') }), confirm: t('Delete'), danger: true }))) return;
    const { error } = await supabase!.from(table).delete().eq('id', r.id);
    if (error) { toast(error.message, 'error'); return; }
    await removeFiles(mediaUrls(cfg!.fields, r));
    toast(t('Deleted.'));
    load();
  }
  async function togglePublish(r: Row) {
    const { error } = await supabase!.from(table).update({ is_published: !r.is_published }).eq('id', r.id);
    if (error) toast(error.message, 'error'); else { toast(t(r.is_published ? 'Unpublished.' : 'Published.')); load(); }
  }
  async function move(r: Row, dir: -1 | 1) {
    const list = [...(rows ?? [])];
    const i = list.findIndex((x) => x.id === r.id), j = i + dir;
    if (j < 0 || j >= list.length) return;
    [list[i], list[j]] = [list[j], list[i]];
    setRows(list.map((x, k) => ({ ...x, sort_order: k })));
    const changed = list.map((x, k) => ({ id: x.id, k, old: x.sort_order })).filter((x) => x.k !== x.old);
    const results = await Promise.all(changed.map((x) => supabase!.from(table).update({ sort_order: x.k }).eq('id', x.id)));
    const err = results.find((x) => x.error)?.error;
    if (err) { toast(err.message, 'error'); load(); }
  }

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-soft">{rows ? t('{n} items · drafts are hidden from the public site', { n: rows.length }) : t('Loading…')}</p>
        <div className="flex gap-2">
          <a href={`/?preview=1#${cfg.section}`} target="_blank" className="btn-ghost min-h-11 flex-1 px-4 sm:flex-none"><Eye className="h-4 w-4" />{t('Preview')}</a>
          <button onClick={openNew} className="btn-lime min-h-11 flex-1 px-4 sm:flex-none"><Plus className="h-4 w-4" />{t('Add new')}</button>
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1"><Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-soft" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('Search…')} aria-label={t('Search')} className="field ps-10" /></div>
        <div className="grid grid-cols-3 rounded-xl bg-white/5 p-1 text-sm">
          {(['all', 'published', 'draft'] as const).map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={`min-h-10 rounded-lg px-3 capitalize ${filter === f ? 'bg-lime font-semibold text-ink' : 'text-soft'}`}>{t(f)}</button>
          ))}
        </div>
      </div>

      {!rows ? <div className="mt-10 grid place-items-center"><Loader2 className="h-6 w-6 animate-spin text-lime" /></div> : (
        <ul className="mt-5 grid grid-cols-1 gap-3">
          {shown.map((r) => {
            const pos = rows.findIndex((x) => x.id === r.id);
            const img = cfg.imageKey ? String(r[cfg.imageKey] ?? '') : '';
            return (
              <motion.li layout key={r.id} className="card flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:p-4">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  {cfg.imageKey && <div className="h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-white/5">{img && !/\.(mp4|webm)/i.test(img) && <img src={img.includes('images.unsplash.com') ? `${img}&w=200` : img} alt="" className="h-full w-full object-cover" loading="lazy" />}</div>}
                  <div className="min-w-0">
                    <p className="truncate font-medium">{en(r[cfg.titleKey]) || <span className="text-soft">{t('Untitled')}</span>}</p>
                    {cfg.subtitle && <p className="truncate text-xs text-soft">{cfg.subtitle(r)}</p>}
                    <div className="mt-1.5"><Badge on={r.is_published}>{t(r.is_published ? 'Published' : 'Draft')}</Badge></div>
                  </div>
                </div>
                <div className="grid grid-cols-5 gap-1.5 sm:flex">
                  <button onClick={() => move(r, -1)} disabled={pos === 0 || !!q || filter !== 'all'} className="grid h-11 place-items-center rounded-xl bg-white/5 disabled:opacity-30 sm:w-11" aria-label={t('Move up')}><ArrowUp className="h-4 w-4" /></button>
                  <button onClick={() => move(r, 1)} disabled={pos === rows.length - 1 || !!q || filter !== 'all'} className="grid h-11 place-items-center rounded-xl bg-white/5 disabled:opacity-30 sm:w-11" aria-label={t('Move down')}><ArrowDown className="h-4 w-4" /></button>
                  <button onClick={() => togglePublish(r)} className="grid h-11 place-items-center rounded-xl bg-white/5 sm:w-11" aria-label={t(r.is_published ? 'Unpublish' : 'Publish')}>{r.is_published ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4 text-lime" />}</button>
                  <button onClick={() => { setIsNew(false); setEditing(structuredClone(r)); }} className="grid h-11 place-items-center rounded-xl bg-white/5 sm:w-11" aria-label={t('Edit')}><Pencil className="h-4 w-4" /></button>
                  <button onClick={() => remove(r)} className="grid h-11 place-items-center rounded-xl bg-red-500/10 text-red-300 sm:w-11" aria-label={t('Delete')}><Trash2 className="h-4 w-4" /></button>
                </div>
              </motion.li>
            );
          })}
          {!shown.length && <li className="card p-10 text-center text-sm text-soft">{t('Nothing here yet.')}</li>}
        </ul>
      )}

      <Sheet open={!!editing} title={isNew ? t('New — {label}', { label: t(cfg.label) }) : t('Edit — {label}', { label: en(editing?.[cfg.titleKey]) || t(cfg.label) })} onClose={closeEditor}
        footer={<div className="grid grid-cols-2 gap-3"><button onClick={closeEditor} className="btn-ghost">{t('Cancel')}</button><button onClick={save} disabled={saving} className="btn-lime">{saving && <Loader2 className="h-4 w-4 animate-spin" />}{t('Save')}</button></div>}>
        {editing && (
          <div className="space-y-5">
            {cfg.fields.map((f) => (
              <FieldInput key={f.key} f={f} values={editing} folder={table} onUploaded={(u) => setUploaded((x) => [...x, u])}
                setValue={(k, v) => setEditing((e) => (e ? { ...e, [k]: v } : e))} />
            ))}
            <FieldInput f={{ key: 'is_published', label: 'Published (visible on the public site)', type: 'bool' }} values={editing} folder={table} onUploaded={() => {}}
              setValue={(k, v) => setEditing((e) => (e ? { ...e, [k]: v } : e))} />
          </div>
        )}
      </Sheet>
    </div>
  );
}
