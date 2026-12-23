import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { LogoMark } from './Logo';

/** Branded intro shown until content is loaded (min ~0.9s so it never flashes). */
export function Loader({ done }: { done: boolean }) {
  const [minElapsed, setMin] = useState(false);
  useEffect(() => { const id = setTimeout(() => setMin(true), 900); return () => clearTimeout(id); }, []);
  const show = !(done && minElapsed);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-ink"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          role="status" aria-label="Loading"
        >
          <div className="flex flex-col items-center gap-6">
            <motion.div initial={{ scale: 0.6, opacity: 0, rotate: -8 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
              <LogoMark className="h-20 w-20 text-white" />
            </motion.div>
            <div className="h-0.5 w-40 overflow-hidden rounded-full bg-white/10">
              <motion.div className="h-full bg-lime" initial={{ x: '-100%' }} animate={{ x: '100%' }} transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
