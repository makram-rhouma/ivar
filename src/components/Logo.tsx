export function LogoMark({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d="M6 52 20 12h8l14 40h-8.5l-3-9H17.2l-3 9zm13.6-16h9l-4.5-13.8z" fill="currentColor" />
      <path d="M36 12h11.5c7.2 0 11.2 3.5 11.2 9 0 3.6-1.9 6.1-5 7.3 4 1.1 6.3 4 6.3 8.1 0 6.3-4.6 10-12.4 10H42.5l2.6-7h2.3c3.3 0 5-1.4 5-3.9s-1.7-3.8-5-3.8h-4.1l2.3-6.5H47c2.9 0 4.3-1.2 4.3-3.3 0-2.1-1.4-3.2-4.3-3.2h-8.4z" fill="var(--color-lime)" />
    </svg>
  );
}

export function Logo({ name, title, titleClass = 'hidden sm:block' }: { name: string; title?: string; titleClass?: string }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark className="h-10 w-10 shrink-0 text-white" />
      <span className="leading-tight">
        <span className="block whitespace-nowrap font-display text-[15px] font-bold tracking-wide">{name}</span>
        {title && <span className={`${titleClass} whitespace-nowrap text-[10px] uppercase tracking-[0.18em] text-soft rtl:tracking-normal rtl:text-xs`}>{title}</span>}
      </span>
    </span>
  );
}
