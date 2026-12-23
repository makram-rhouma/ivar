import { useEffect, useState } from 'react';

/** Id of the section currently crossing the middle of the viewport. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  const key = ids.join();
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    const list = key.split(',');
    list.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    // The footer sits below the last section: treat the page bottom as that section.
    const onScroll = () => { if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) setActive(list[list.length - 1]); };
    addEventListener('scroll', onScroll, { passive: true });
    return () => { io.disconnect(); removeEventListener('scroll', onScroll); };
  }, [key]);
  return active;
}
