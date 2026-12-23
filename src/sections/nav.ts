import type { UIKey } from '../i18n/ui';

export const SECTIONS: { id: string; label: UIKey }[] = [
  { id: 'home', label: 'nav_home' },
  { id: 'about', label: 'nav_about' },
  { id: 'coaching', label: 'nav_coaching' },
  { id: 'experience', label: 'nav_experience' },
  { id: 'certifications', label: 'nav_certifications' },
  { id: 'skills', label: 'nav_skills' },
  { id: 'gallery', label: 'nav_gallery' },
  { id: 'contact', label: 'nav_contact' },
];
export const DESKTOP_NAV = SECTIONS.filter((s) => s.id !== 'gallery');
