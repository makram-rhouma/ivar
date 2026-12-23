import { animate, useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

/** Counts up the first number inside `value` (e.g. "EQF 4", "2023") when it scrolls into view. */
export function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const match = value.match(/\d+/);
  const target = match ? Number(match[0]) : 0;
  const start = target > 100 ? target - 20 : 0;
  const has = !!match;
  const [n, setN] = useState(reduce ? target : start);
  useEffect(() => {
    if (!inView || !has || reduce) return;
    const c = animate(start, target, { duration: 1.8, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, target, start, reduce, has]);
  return <span ref={ref} className="tabular-nums">{match ? value.replace(match[0], String(n)) : value}</span>;
}
