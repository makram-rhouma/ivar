import type { Session } from '@supabase/supabase-js';
import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Loader2, Lock, Mail } from 'lucide-react';
import { LogoMark } from '../../components/Logo';
import { supabase } from '../../lib/supabase';
import { LangSwitch } from './LangSwitch';
import { useT } from './i18n';
import { useAdminUI } from './ui';

function Card({ title, sub, children }: { title: string; sub: string; children: React.ReactNode }) {
  const { t, rtl } = useT();
  return (
    <div className="relative grid min-h-screen place-items-center overflow-hidden p-5">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-lime/10 blur-3xl" />
      <div className="card relative w-full max-w-sm p-7">
        <LogoMark className="h-12 w-12 text-white" />
        <h1 className="mt-6 font-display text-2xl font-bold">{title}</h1>
        <p className="mt-1 text-sm text-soft">{sub}</p>
        {children}
      </div>
      <a href="/" className="absolute start-4 top-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-white/5 px-4 text-sm text-soft hover:text-lime" style={{ marginTop: 'env(safe-area-inset-top)' }}>
        <ArrowLeft className={`h-4 w-4 ${rtl ? '-scale-x-100' : ''}`} />{t('Back to website')}
      </a>
      <div className="absolute end-4 top-4" style={{ marginTop: 'env(safe-area-inset-top)' }}><LangSwitch /></div>
    </div>
  );
}

export function Login() {
  const { toast } = useAdminUI();
  const { t } = useT();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState<'login' | 'forgot'>('login');
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    if (mode === 'login') {
      const { error } = await supabase!.auth.signInWithPassword({ email: email.trim(), password });
      if (error) toast(t('Invalid email or password.'), 'error');
    } else {
      const { error } = await supabase!.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${location.origin}/admin/reset` });
      toast(error ? error.message : t('If this account exists, a reset link has been sent.'), error ? 'error' : 'ok');
      if (!error) setMode('login');
    }
    setBusy(false);
  }

  return (
    <Card title={t(mode === 'login' ? 'Admin sign in' : 'Reset password')} sub={t(mode === 'login' ? 'Manage the portfolio content.' : 'We will email you a secure reset link.')}>
      <form onSubmit={submit} className="mt-6 space-y-3">
        <div className="relative"><Mail className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-soft" />
          <input type="email" required autoComplete="email" placeholder={t('Email')} aria-label={t('Email')} value={email} onChange={(e) => setEmail(e.target.value)} className="field ps-11" /></div>
        {mode === 'login' && <div className="relative"><Lock className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-soft" />
          <input type="password" required autoComplete="current-password" placeholder={t('Password')} aria-label={t('Password')} value={password} onChange={(e) => setPassword(e.target.value)} className="field ps-11" /></div>}
        <button disabled={busy} className="btn-lime w-full">{busy && <Loader2 className="h-4 w-4 animate-spin" />}{t(mode === 'login' ? 'Sign in' : 'Send reset link')}</button>
      </form>
      <button onClick={() => setMode(mode === 'login' ? 'forgot' : 'login')} className="mt-4 min-h-11 text-sm text-soft hover:text-lime">
        {t(mode === 'login' ? 'Forgot password?' : 'Back to sign in')}
      </button>
    </Card>
  );
}

export function ResetPassword({ session }: { session: Session | null | undefined }) {
  const { toast } = useAdminUI();
  const { t } = useT();
  const nav = useNavigate();
  const [pw, setPw] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (pw.length < 10) { toast(t('Use at least 10 characters.'), 'error'); return; }
    setBusy(true);
    const { error } = await supabase!.auth.updateUser({ password: pw });
    setBusy(false);
    if (error) toast(error.message, 'error'); else { toast(t('Password updated.')); nav('/admin'); }
  }
  if (!session) return <Card title={t('Reset password')} sub={t('Open this page from the link in your reset email. The link may have expired — request a new one.')}><a href="/admin" className="btn-ghost mt-6 w-full">{t('Back to sign in')}</a></Card>;
  return (
    <Card title={t('Choose a new password')} sub={session.user.email ?? ''}>
      <form onSubmit={submit} className="mt-6 space-y-3">
        <input type="password" autoComplete="new-password" minLength={10} required placeholder={t('New password (min 10 chars)')} aria-label={t('New password')} value={pw} onChange={(e) => setPw(e.target.value)} className="field" />
        <button disabled={busy} className="btn-lime w-full">{busy && <Loader2 className="h-4 w-4 animate-spin" />}{t('Update password')}</button>
      </form>
    </Card>
  );
}
