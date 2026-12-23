import { motion, type HTMLMotionProps } from 'motion/react';

export const ease = [0.16, 1, 0.3, 1] as const;

/** Fade/slide in once when scrolled into view. */
export function Reveal({ delay = 0, y = 28, ...rest }: HTMLMotionProps<'div'> & { delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.8, delay, ease }}
      {...rest}
    />
  );
}

export function SectionHeading({ eyebrow, title, sub, center }: { eyebrow: string; title: string; sub?: string; center?: boolean }) {
  return (
    <div className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <Reveal y={12}>
        <p className="eyebrow flex items-center gap-3" style={center ? { justifyContent: 'center' } : undefined}>
          <span className="h-px w-8 bg-lime" aria-hidden="true" />{eyebrow}
        </p>
      </Reveal>
      {/* Observe the unclipped h2: the span starts outside its overflow box and would never intersect */}
      <motion.h2 className="h-section mt-4 overflow-hidden" initial="hidden" whileInView="show" viewport={{ once: true }}>
        <motion.span className="block" variants={{ hidden: { y: '105%' }, show: { y: 0 } }} transition={{ duration: 0.9, ease }}>
          {title}
        </motion.span>
      </motion.h2>
      {sub && <Reveal delay={0.15}><p className="mt-5 text-base leading-relaxed text-soft sm:text-lg">{sub}</p></Reveal>}
    </div>
  );
}
