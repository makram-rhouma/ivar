import type { Session } from '@supabase/supabase-js';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router';
import { ArrowLeft, ExternalLink, Eye, LogOut, Menu, ShieldAlert, UserCog, X } from 'lucide-react';
import { ErrorBoundary } from '../../components/ErrorBoundary';
import { LogoMark } from '../../components/Logo';
import { supabase } from '../../lib/supabase';
import Account from './Account';
import CrudPage from './CrudPage';
import { Login, ResetPassword } from './Login';
import Messages from './Messages';
import Overview from './Overview';
import { NAV } from './schema';
import SettingsEditor from './SettingsEditor';
import { AdminUIProvider } from './ui';

function useAuth() {
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [isAdmin, setIsAdmin] = useState<boolean | undefined>(undefined);
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);
  const uid = session?.user.id;
  useEffect(() => {
    if (!supabase || !uid) { setIsAdmin(undefined); return; }
    // UI gate only — every write is enforced again by RLS via public.is_admin().
    supabase.from('admin_users').select('user_id').eq('user_id', uid).maybeSingle()
      .then(({ data, error }) => setIsAdmin(!error && !!data));
  }, [uid]);
  return { session, isAdmin };
}

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label="Admin" className="flex-1 overflow-y-auto px-3 py-4">
      <ul className="space-y-0.5">
        {NAV.map((n) => (
          <li key={n.to}>
            <NavLink to={n.to} end onClick={onNavigate}
              className={({ isActive }) => `flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm transition ${isActive ? 'bg-lime/12 font-semibold text-lime' : 'text-soft hover:bg-white/5 hover:text-white'}`}>
              <n.icon className="h-[18px] w-[18px] shrink-0" />{n.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Shell({ email }: { email: string }) {
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  const nav = useNavigate();
  const current = [...NAV].sort((a, b) => b.to.length - a.to.length).find((n) => loc.pathname.startsWith(n.to));
  const signOut = async () => { await supabase!.auth.signOut(); nav('/admin/login'); };
  const brand = (
    <Link to="/admin" className="flex items-center gap-3 px-5 py-5"><LogoMark className="h-9 w-9 text-white" /><span className="leading-tight"><span className="block font-display font-bold">AB Admin</span><span className="text-xs text-soft">Portfolio CMS</span></span></Link>
  );
  const foot = (
    <div className="border-t border-white/8 p-3">
      <a href="/" target="_blank" className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm text-soft hover:bg-white/5 hover:text-white"><ExternalLink className="h-4 w-4" />View website</a>
      <a href="/?preview=1" target="_blank" className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm text-soft hover:bg-white/5 hover:text-white"><Eye className="h-4 w-4" />Preview drafts</a>
      <button onClick={signOut} className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm text-red-300 hover:bg-red-500/10"><LogOut className="h-4 w-4" />Log out</button>
    </div>
  );

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[264px_1fr]">
      <aside className="sticky top-0 hidden h-screen flex-col border-e border-white/8 bg-navy/60 lg:flex">{brand}<Sidebar />{foot}</aside>
      <AnimatePresence>
        {open && (
          <>
            <motion.div className="fixed inset-0 z-40 bg-ink/70 backdrop-blur-sm lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
            <motion.aside className="fixed inset-y-0 start-0 z-50 flex w-[82%] max-w-xs flex-col bg-navy lg:hidden" style={{ paddingTop: 'env(safe-area-inset-top)', paddingBottom: 'env(safe-area-inset-bottom)' }}
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', stiffness: 340, damping: 34 }}
              drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={{ left: 0.5, right: 0 }} onDragEnd={(_, i) => i.offset.x < -80 && setOpen(false)}>
              <div className="flex items-center justify-between pe-3">{brand}<button onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full bg-white/5" aria-label="Close menu"><X className="h-5 w-5" /></button></div>
              <Sidebar onNavigate={() => setOpen(false)} />{foot}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
      <div className="flex min-h-screen min-w-0 flex-col">
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-white/8 bg-ink/85 px-4 py-3 backdrop-blur-xl sm:px-6" style={{ paddingTop: 'calc(0.75rem + env(safe-area-inset-top))' }}>
          <button onClick={() => setOpen(true)} className="grid h-11 w-11 place-items-center rounded-xl bg-white/5 lg:hidden" aria-label="Open menu"><Menu className="h-5 w-5" /></button>
          <LogoMark className="h-7 w-7 text-white lg:hidden" />
          <h1 className="min-w-0 flex-1 truncate font-display text-lg font-bold">{current?.label ?? 'Admin'}</h1>
          <div className="flex items-center gap-2 rounded-full bg-white/5 py-1 pe-1 ps-3">
            <span className="hidden max-w-48 truncate text-xs text-soft sm:block">{email}</span>
            <Link to="/admin/account" className="grid h-9 w-9 place-items-center rounded-full bg-lime font-display text-sm font-bold text-ink" aria-label="Account">{email[0]?.toUpperCase()}</Link>
          </div>
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 p-4 pb-10 sm:p-6 lg:p-8">
          <ErrorBoundary inline key={loc.pathname}>
          <Routes>
            <Route index element={<Overview />} />
            <Route path="settings/:slug" element={<SettingsEditor />} />
            <Route path="content/:table" element={<CrudPage />} />
            <Route path="messages" element={<Messages />} />
            <Route path="account" element={<Account />} />
            <Route path="*" element={<p className="text-soft">Not found.</p>} />
          </Routes>
          </ErrorBoundary>
        </main>
        <footer className="border-t border-white/8 bg-navy/40" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <LogoMark className="h-8 w-8 text-white" />
              <div className="leading-tight">
                <p className="font-display text-sm font-bold">Amine Ben Naceur</p>
                <p className="text-xs text-soft">Portfolio CMS · © {new Date().getFullYear()}</p>
              </div>
            </div>
            <nav aria-label="Admin footer" className="grid grid-cols-3 gap-2 text-xs sm:flex sm:gap-1">
              <a href="/" target="_blank" className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-white/5 px-3 text-soft hover:text-lime"><ExternalLink className="h-3.5 w-3.5" />Website</a>
              <a href="/?preview=1" target="_blank" className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-white/5 px-3 text-soft hover:text-lime"><Eye className="h-3.5 w-3.5" />Preview</a>
              <Link to="/admin/account" className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-white/5 px-3 text-soft hover:text-lime"><UserCog className="h-3.5 w-3.5" />Account</Link>
            </nav>
          </div>
        </footer>
      </div>
    </div>
  );
}

function Center({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative grid min-h-screen place-items-center p-5">
      <a href="/" className="absolute start-4 top-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-white/5 px-4 text-sm text-soft hover:text-lime"><ArrowLeft className="h-4 w-4" />Back to website</a>
      <div className="w-full max-w-sm text-center">{children}</div>
    </div>
  );
}

export default function AdminApp() {
  const { session, isAdmin } = useAuth();
  const loc = useLocation();
  useEffect(() => {
    document.documentElement.dir = 'ltr';
    document.title = 'Admin — Amine Ben Naceur';
    const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex'; document.head.appendChild(m);
    return () => m.remove();
  }, []);

  let body: React.ReactNode;
  if (!supabase) body = <Center><ShieldAlert className="mx-auto h-10 w-10 text-lime" /><p className="mt-4 font-display text-xl font-bold">Supabase is not configured</p><p className="mt-2 text-sm text-soft">Set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY, then rebuild.</p></Center>;
  else if (loc.pathname.startsWith('/admin/reset')) body = <ResetPassword session={session} />;
  else if (session === undefined || (session && isAdmin === undefined)) body = <Center><LogoMark className="mx-auto h-12 w-12 animate-pulse text-white" /></Center>;
  else if (!session) body = <Login />;
  else if (!isAdmin) body = (
    <Center>
      <ShieldAlert className="mx-auto h-10 w-10 text-red-400" />
      <p className="mt-4 font-display text-xl font-bold">Access denied</p>
      <p className="mt-2 text-sm text-soft">{session.user.email} is not an authorized administrator.</p>
      <button className="btn-ghost mt-6" onClick={() => supabase!.auth.signOut()}>Sign out</button>
    </Center>
  );
  else body = <Shell email={session.user.email ?? ''} />;

  return <AdminUIProvider><div dir="ltr" lang="en" className="min-h-screen bg-ink font-sans [--font-display:'Space_Grotesk',system-ui] [--font-sans:'Inter',system-ui]">{body}</div></AdminUIProvider>;
}
