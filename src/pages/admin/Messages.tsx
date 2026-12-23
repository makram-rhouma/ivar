import { useCallback, useEffect, useMemo, useState } from 'react';
import { Archive, ArchiveRestore, Loader2, Mail, MailOpen, Phone, Reply, Search, Trash2 } from 'lucide-react';
import { useT } from './i18n';
import { supabase } from '../../lib/supabase';
import type { ContactMessage } from '../../types/content';
import { Sheet, useAdminUI } from './ui';

const FILTERS = ['inbox', 'unread', 'read', 'archived'] as const;
const fmt = (d: string) => new Date(d).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });

export default function Messages() {
  const { toast, confirm } = useAdminUI();
  const { t } = useT();
  const [msgs, setMsgs] = useState<ContactMessage[] | null>(null);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('inbox');
  const [q, setQ] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);

  const load = useCallback(async () => {
    const { data, error } = await supabase!.from('contact_messages').select('*').order('created_at', { ascending: false }).limit(1000);
    if (error) toast(error.message, 'error');
    setMsgs(data ?? []);
  }, [toast]);
  useEffect(() => { load(); }, [load]);

  const shown = useMemo(() => (msgs ?? []).filter((m) => {
    const f = filter === 'archived' ? m.is_archived : !m.is_archived && (filter === 'inbox' || (filter === 'unread') === !m.is_read);
    const s = q.toLowerCase();
    return f && (!s || [m.full_name, m.email, m.subject, m.message, m.phone].some((x) => x.toLowerCase().includes(s)));
  }), [msgs, filter, q]);
  const open = msgs?.find((m) => m.id === openId);

  async function patch(m: ContactMessage, p: Partial<ContactMessage>, note?: string) {
    setMsgs((l) => l?.map((x) => (x.id === m.id ? { ...x, ...p } : x)) ?? l);
    const { error } = await supabase!.from('contact_messages').update(p).eq('id', m.id);
    if (error) { toast(error.message, 'error'); load(); } else if (note) toast(note);
  }
  async function remove(m: ContactMessage) {
    if (!(await confirm({ title: t('Delete message?'), body: t('From {name}. This cannot be undone.', { name: m.full_name }), confirm: t('Delete'), danger: true }))) return;
    const { error } = await supabase!.from('contact_messages').delete().eq('id', m.id);
    if (error) { toast(error.message, 'error'); return; }
    setOpenId(null); toast(t('Message deleted.')); load();
  }
  function view(m: ContactMessage) { setOpenId(m.id); if (!m.is_read) patch(m, { is_read: true }); }

  return (
    <div>
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1"><Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-soft" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('Search name, email, text…')} aria-label={t('Search messages')} className="field ps-10" /></div>
        <div className="grid grid-cols-4 rounded-xl bg-white/5 p-1 text-sm">
          {FILTERS.map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={`min-h-10 rounded-lg px-2 capitalize sm:px-3 ${filter === f ? 'bg-lime font-semibold text-ink' : 'text-soft'}`}>
              {t(f)}{f === 'unread' && msgs ? ` (${msgs.filter((m) => !m.is_read && !m.is_archived).length})` : ''}
            </button>
          ))}
        </div>
      </div>
      {!msgs ? <div className="grid place-items-center py-16"><Loader2 className="h-6 w-6 animate-spin text-lime" /></div> : (
        <ul className="mt-5 grid grid-cols-1 gap-2">
          {shown.map((m) => (
            <li key={m.id}>
              <button onClick={() => view(m)} className={`card flex w-full items-start gap-3 p-4 text-start transition hover:border-lime/30 ${!m.is_read ? 'border-lime/25' : ''}`}>
                <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${m.is_read ? 'bg-white/10' : 'bg-lime shadow-[0_0_10px] shadow-lime'}`} />
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-3"><span className={`truncate ${m.is_read ? '' : 'font-semibold'}`}>{m.full_name}</span><span className="shrink-0 text-xs text-soft">{fmt(m.created_at)}</span></span>
                  <span className="block truncate text-sm text-white/80">{m.subject || t('(no subject)')}</span>
                  <span className="block truncate text-xs text-soft">{m.message}</span>
                </span>
              </button>
            </li>
          ))}
          {!shown.length && <li className="card p-10 text-center text-sm text-soft">{t('No messages.')}</li>}
        </ul>
      )}
      <Sheet open={!!open} title={open?.subject || t('Message')} onClose={() => setOpenId(null)}
        footer={open && (
          <div className="grid grid-cols-4 gap-2">
            <a href={`mailto:${open.email}?subject=${encodeURIComponent(`Re: ${open.subject || 'Your message'}`)}`} className="btn-lime col-span-4 sm:col-span-1"><Reply className="h-4 w-4" />{t('Reply')}</a>
            <button onClick={() => patch(open, { is_read: !open.is_read }, t(open.is_read ? 'Marked unread.' : 'Marked read.'))} className="btn-ghost col-span-2 px-2 text-xs sm:col-span-1">{open.is_read ? <Mail className="h-4 w-4" /> : <MailOpen className="h-4 w-4" />}{t(open.is_read ? 'Unread' : 'Read')}</button>
            <button onClick={() => patch(open, { is_archived: !open.is_archived }, t(open.is_archived ? 'Restored to inbox.' : 'Archived.'))} className="btn-ghost col-span-2 px-2 text-xs sm:col-span-1">{open.is_archived ? <ArchiveRestore className="h-4 w-4" /> : <Archive className="h-4 w-4" />}{t(open.is_archived ? 'Restore' : 'Archive')}</button>
            <button onClick={() => remove(open)} className="btn col-span-4 bg-red-500/10 text-red-300 sm:col-span-1"><Trash2 className="h-4 w-4" />{t('Delete')}</button>
          </div>
        )}>
        {open && (
          <div>
            <p className="font-display text-xl font-bold">{open.full_name}</p>
            <p className="mt-1 text-xs text-soft">{fmt(open.created_at)}</p>
            <div className="mt-4 grid gap-2 text-sm">
              <a href={`mailto:${open.email}`} className="flex items-center gap-2 break-all text-lime"><Mail className="h-4 w-4 shrink-0" />{open.email}</a>
              {open.phone && <a href={`tel:${open.phone}`} className="flex items-center gap-2 text-lime"><Phone className="h-4 w-4" />{open.phone}</a>}
            </div>
            <p className="mt-6 whitespace-pre-wrap rounded-2xl bg-ink/50 p-4 text-sm leading-relaxed">{open.message}</p>
          </div>
        )}
      </Sheet>
    </div>
  );
}
