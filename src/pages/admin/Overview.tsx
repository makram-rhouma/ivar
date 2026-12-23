import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Eye, Image, Inbox, Plus, Award } from 'lucide-react';
import { useT } from './i18n';
import { supabase } from '../../lib/supabase';
import type { ContactMessage } from '../../types/content';
import { TABLES } from './schema';

export default function Overview() {
  const { t, rtl } = useT();
  const tr = t;
  const [counts, setCounts] = useState<Record<string, { total: number; drafts: number }>>({});
  const [unread, setUnread] = useState(0);
  const [recent, setRecent] = useState<ContactMessage[]>([]);

  useEffect(() => {
    const db = supabase!;
    Promise.all(TABLES.map(async (t) => {
      const [all, drafts] = await Promise.all([
        db.from(t.table).select('id', { count: 'exact', head: true }),
        db.from(t.table).select('id', { count: 'exact', head: true }).eq('is_published', false),
      ]);
      return [t.table, { total: all.count ?? 0, drafts: drafts.count ?? 0 }] as const;
    })).then((r) => setCounts(Object.fromEntries(r)));
    db.from('contact_messages').select('id', { count: 'exact', head: true }).eq('is_read', false).eq('is_archived', false).then((r) => setUnread(r.count ?? 0));
    db.from('contact_messages').select('*').eq('is_archived', false).order('created_at', { ascending: false }).limit(5).then((r) => setRecent(r.data ?? []));
  }, []);

  const quick = [
    { to: '/admin/content/certifications', label: t('Add certificate'), icon: Award },
    { to: '/admin/content/gallery_items', label: t('Upload to gallery'), icon: Image },
    { to: '/admin/content/experiences', label: t('Add experience'), icon: Plus },
  ];

  return (
    <div className="space-y-6">
      <div className="card relative overflow-hidden p-6 sm:p-8">
        <div className="pointer-events-none absolute -end-16 -top-16 h-56 w-56 rounded-full bg-lime/15 blur-3xl" />
        <p className="eyebrow">{t('Dashboard')}</p>
        <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">{t('Welcome back.')}</h2>
        <p className="mt-1 text-sm text-soft">{t('Everything on the public portfolio is managed from here, in English and Arabic.')}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <a href="/" target="_blank" className="btn-lime min-h-11"><Eye className="h-4 w-4" />{t('View website')}</a>
          <a href="/?preview=1" target="_blank" className="btn-ghost min-h-11">{t('Preview drafts')}</a>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Link to="/admin/messages" className="card col-span-2 flex items-center gap-4 p-5 transition hover:border-lime/40 md:col-span-1">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-lime text-ink"><Inbox className="h-6 w-6" /></span>
          <span><span className="block font-display text-3xl font-bold">{unread}</span><span className="text-xs text-soft">{t('Unread messages')}</span></span>
        </Link>
        {TABLES.filter((x) => x.table !== 'social_links').map((x, i) => (
          <motion.div key={x.table} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
            <Link to={`/admin/content/${x.table}`} className="card block h-full p-4 transition hover:border-lime/40">
              <x.icon className="h-5 w-5 text-lime" />
              <p className="mt-3 font-display text-2xl font-bold">{counts[x.table]?.total ?? '–'}</p>
              <p className="text-xs text-soft">{tr(x.label)}{counts[x.table]?.drafts ? ` · ${tr('{n} draft', { n: counts[x.table].drafts })}` : ''}</p>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <section className="card p-5">
          <div className="flex items-center justify-between"><h3 className="font-display font-bold">{t('Recent messages')}</h3><Link to="/admin/messages" className="text-sm text-lime">{t('View all')}</Link></div>
          <ul className="mt-4 divide-y divide-white/5">
            {recent.map((m) => (
              <li key={m.id} className="flex items-center gap-3 py-3">
                <span className={`h-2 w-2 shrink-0 rounded-full ${m.is_read ? 'bg-white/15' : 'bg-lime'}`} />
                <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">{m.full_name}</span><span className="block truncate text-xs text-soft">{m.subject || m.message}</span></span>
                <span className="shrink-0 text-xs text-soft">{new Date(m.created_at).toLocaleDateString()}</span>
              </li>
            ))}
            {!recent.length && <li className="py-6 text-center text-sm text-soft">{t('No messages yet.')}</li>}
          </ul>
        </section>
        <section className="card p-5">
          <h3 className="font-display font-bold">{t('Quick actions')}</h3>
          <ul className="mt-4 space-y-2">
            {quick.map((q) => (
              <li key={q.to}><Link to={q.to} className="flex min-h-12 items-center gap-3 rounded-xl border border-lime/20 px-4 text-sm font-medium text-lime hover:bg-lime/10"><q.icon className="h-4 w-4" /><span className="flex-1">{q.label}</span><ArrowRight className={`h-4 w-4 ${rtl ? '-scale-x-100' : ''}`} /></Link></li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
