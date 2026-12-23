import { useEffect, useState, type FormEvent } from 'react';
import { Loader2, LogOut, ShieldCheck } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAdminUI } from './ui';

export default function Account() {
  const { toast } = useAdminUI();
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => { supabase!.auth.getUser().then(({ data }) => setEmail(data.user?.email ?? '')); }, []);

  async function change(e: FormEvent) {
    e.preventDefault();
    if (pw.length < 10) return toast('Use at least 10 characters.', 'error');
    if (pw !== pw2) return toast('Passwords do not match.', 'error');
    setBusy(true);
    const { error } = await supabase!.auth.updateUser({ password: pw });
    setBusy(false);
    if (error) toast(error.message, 'error'); else { toast('Password updated.'); setPw(''); setPw2(''); }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <section className="card p-6">
        <ShieldCheck className="h-8 w-8 text-lime" />
        <h2 className="mt-4 font-display text-xl font-bold">Administrator</h2>
        <p className="mt-1 break-all text-sm text-soft">{email}</p>
        <p className="mt-4 text-xs leading-relaxed text-soft">Admin rights come from the <code>admin_users</code> table and are enforced by database policies. New admins can only be added from the Supabase SQL editor.</p>
        <button onClick={() => supabase!.auth.signOut()} className="btn-ghost mt-6 w-full sm:w-auto"><LogOut className="h-4 w-4" />Log out</button>
      </section>
      <form onSubmit={change} className="card space-y-3 p-6">
        <h2 className="font-display text-xl font-bold">Change password</h2>
        <input type="password" autoComplete="new-password" placeholder="New password (min 10 chars)" aria-label="New password" value={pw} onChange={(e) => setPw(e.target.value)} className="field" />
        <input type="password" autoComplete="new-password" placeholder="Confirm new password" aria-label="Confirm new password" value={pw2} onChange={(e) => setPw2(e.target.value)} className="field" />
        <button disabled={busy} className="btn-lime w-full">{busy && <Loader2 className="h-4 w-4 animate-spin" />}Update password</button>
      </form>
    </div>
  );
}
