import { Globe, Music2 } from 'lucide-react';

// Lucide dropped brand logos; these are simple monochrome marks.
const P = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export function SocialIcon({ platform, className = 'h-4 w-4' }: { platform: string; className?: string }) {
  const svg = (children: React.ReactNode) => <svg viewBox="0 0 24 24" className={className} aria-hidden="true">{children}</svg>;
  switch (platform) {
    case 'instagram': return svg(<g {...P}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></g>);
    case 'youtube': return svg(<g {...P}><rect x="2" y="5" width="20" height="14" rx="4" /><path d="m10 9 5 3-5 3z" fill="currentColor" /></g>);
    case 'linkedin': return svg(<g {...P}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" /></g>);
    case 'facebook': return svg(<path {...P} d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z" />);
    case 'x': return svg(<path {...P} d="M4 4l16 16M20 4 4 20" />);
    case 'tiktok': return <Music2 className={className} aria-hidden="true" />;
    default: return <Globe className={className} aria-hidden="true" />;
  }
}
