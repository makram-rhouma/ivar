import { AnimatePresence, motion } from 'motion/react';
import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react';
import { CheckCircle2, TriangleAlert, X } from 'lucide-react';
import { useT } from './i18n';

type Toast = { id: number; text: string; kind: 'ok' | 'error' };
type ConfirmOpts = { title: string; body?: string; confirm?: string; danger?: boolean };
const Ctx = createContext<{ toast: (text: string, kind?: Toast['kind']) => void; confirm: (o: ConfirmOpts) => Promise<boolean> } | null>(null);

export function AdminUIProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [dialog, setDialog] = useState<ConfirmOpts | null>(null);
  const resolver = useRef<(v: boolean) => void>(() => {});
  const { t: tr } = useT();

  const toast = useCallback((text: string, kind: Toast['kind'] = 'ok') => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, text, kind }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4500);
  }, []);
  const confirm = useCallback((o: ConfirmOpts) => new Promise<boolean>((res) => { resolver.current = res; setDialog(o); }), []);
  const close = (v: boolean) => { resolver.current(v); setDialog(null); };

  return (
    <Ctx.Provider value={{ toast, confirm }}>
      {children}
      <div className="pointer-events-none fixed inset-x-3 top-3 z-[90] flex flex-col items-center gap-2 sm:inset-x-auto sm:end-4 sm:items-end" aria-live="polite">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div key={t.id} layout initial={{ opacity: 0, y: -16, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -16 }}
              className={`pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl border p-4 text-sm shadow-2xl backdrop-blur-xl ${t.kind === 'ok' ? 'border-lime/30 bg-navy/95' : 'border-red-400/30 bg-[#2a1216]/95'}`}>
              {t.kind === 'ok' ? <CheckCircle2 className="h-5 w-5 shrink-0 text-lime" /> : <TriangleAlert className="h-5 w-5 shrink-0 text-red-400" />}
              <span className="flex-1">{t.text}</span>
              <button onClick={() => setToasts((x) => x.filter((y) => y.id !== t.id))} aria-label={tr('Dismiss')}><X className="h-4 w-4 text-soft" /></button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <AnimatePresence>
        {dialog && (
          <motion.div className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/70 backdrop-blur-sm sm:items-center sm:p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => close(false)}>
            <motion.div role="alertdialog" aria-modal="true" aria-labelledby="dlg-title" onClick={(e) => e.stopPropagation()}
              className="w-full rounded-t-3xl border border-white/10 bg-navy p-6 sm:max-w-md sm:rounded-3xl" style={{ paddingBottom: 'calc(1.5rem + env(safe-area-inset-bottom))' }}
              initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 60, opacity: 0 }} transition={{ type: 'spring', stiffness: 380, damping: 32 }}>
              <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-white/15 sm:hidden" />
              <h2 id="dlg-title" className="font-display text-lg font-bold">{dialog.title}</h2>
              {dialog.body && <p className="mt-2 text-sm text-soft">{dialog.body}</p>}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <button className="btn-ghost" onClick={() => close(false)}>{tr('Cancel')}</button>
                <button autoFocus className={dialog.danger ? 'btn bg-red-500 text-white hover:bg-red-400' : 'btn-lime'} onClick={() => close(true)}>{dialog.confirm ?? tr('Confirm')}</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}

export function useAdminUI() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useAdminUI outside provider');
  return c;
}

/** Editor panel: full-screen sheet on phones, side drawer on desktop. */
export function Sheet({ open, title, onClose, children, footer }: { open: boolean; title: string; onClose: () => void; children: ReactNode; footer: ReactNode }) {
  const { t, rtl } = useT();
  const off = rtl ? '-100%' : '100%';
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70] flex justify-end bg-ink/70 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div role="dialog" aria-modal="true" aria-label={title}
            className="flex h-[100dvh] w-full flex-col border-white/10 bg-navy sm:max-w-2xl sm:border-s"
            initial={{ x: off }} animate={{ x: 0 }} exit={{ x: off }} transition={{ type: 'spring', stiffness: 320, damping: 34 }}>
            <header className="flex items-center justify-between gap-3 border-b border-white/8 px-5 py-4" style={{ paddingTop: 'calc(1rem + env(safe-area-inset-top))' }}>
              <h2 className="truncate font-display text-lg font-bold">{title}</h2>
              <button onClick={onClose} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/5" aria-label={t('Close')}><X className="h-5 w-5" /></button>
            </header>
            <div className="flex-1 overflow-y-auto overscroll-contain p-5">{children}</div>
            <footer className="border-t border-white/8 bg-navy p-4" style={{ paddingBottom: 'calc(1rem + env(safe-area-inset-bottom))' }}>{footer}</footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export const Badge = ({ on, children }: { on: boolean; children: ReactNode }) => (
  <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${on ? 'bg-lime/12 text-lime' : 'bg-white/8 text-soft'}`}>
    <span className={`h-1.5 w-1.5 rounded-full ${on ? 'bg-lime' : 'bg-soft'}`} />{children}
  </span>
);
