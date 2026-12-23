import {
  Award, Briefcase, Dumbbell, Globe2, Home, Image, Inbox, Languages, LayoutDashboard, Link2, Search, Settings, Sparkles, User, UserCog, BarChart3, Phone, type LucideIcon,
} from 'lucide-react';
import { ICONS } from '../../components/Icon';

export type FieldType = 'text' | 'url' | 'textarea' | 'i18n' | 'i18n_textarea' | 'i18n_list' | 'media' | 'select' | 'bool';
export type MediaKind = 'image' | 'pdf' | 'video' | 'image_pdf' | 'image_video';
export interface Field { key: string; label: string; type: FieldType; options?: string[]; media?: MediaKind; help?: string; required?: boolean }

export interface TableConfig {
  table: string; label: string; icon: LucideIcon; section: string;
  titleKey: string; subtitle?: (r: Record<string, unknown>) => string; imageKey?: string;
  fields: Field[]; blank: Record<string, unknown>;
}
export interface SettingsPage { slug: string; label: string; icon: LucideIcon; section: string; blocks: { key: string; title?: string; fields: Field[] }[] }

const i18n = (key: string, label: string, required = false): Field => ({ key, label, type: 'i18n', required });
const en = (v: unknown) => (v as Record<string, string> | undefined)?.en ?? '';
const icons = Object.keys(ICONS);
const e = { en: '', ar: '' };
const el = { en: [], ar: [] };

export const TABLES: TableConfig[] = [
  {
    table: 'services', label: 'Coaching Services', icon: Dumbbell, section: 'coaching', titleKey: 'title', imageKey: 'image_url',
    subtitle: (r) => en(r.description),
    fields: [i18n('title', 'Title', true), { key: 'description', label: 'Short description', type: 'i18n_textarea' },
      { key: 'bullets', label: 'Bullet points (one per line)', type: 'i18n_list' }, { key: 'icon', label: 'Icon', type: 'select', options: icons },
      { key: 'image_url', label: 'Card image', type: 'media', media: 'image' }],
    blank: { title: e, description: e, bullets: el, icon: 'Dumbbell', image_url: '' },
  },
  {
    table: 'experiences', label: 'Professional Experience', icon: Briefcase, section: 'experience', titleKey: 'role',
    subtitle: (r) => `${r.company} · ${r.start_label} – ${en(r.end_label)}`,
    fields: [i18n('role', 'Role / title', true), { key: 'company', label: 'Organization', type: 'text', required: true }, i18n('location', 'Location'),
      { key: 'start_label', label: 'Start (e.g. 2023)', type: 'text', required: true }, i18n('end_label', 'End (e.g. 2025 / Present)'),
      { key: 'is_current', label: 'Current position', type: 'bool' }, { key: 'responsibilities', label: 'Responsibilities (one per line)', type: 'i18n_list' }],
    blank: { role: e, company: '', location: e, start_label: '', end_label: e, is_current: false, responsibilities: el },
  },
  {
    table: 'certifications', label: 'Certifications', icon: Award, section: 'certifications', titleKey: 'title', imageKey: 'image_url',
    subtitle: (r) => `${en(r.issuer)} · ${en(r.date_label)}`,
    fields: [{ key: 'category', label: 'Group', type: 'select', options: ['fitness', 'additional'], help: '“additional” = non-fitness qualifications (e.g. languages)' },
      i18n('title', 'Certificate title', true), i18n('issuer', 'Issuing organization'), i18n('date_label', 'Date'), i18n('recognition', 'Recognition'),
      { key: 'certificate_no', label: 'Certificate ID / No.', type: 'text' }, i18n('details', 'Details'),
      { key: 'image_url', label: 'Certificate image', type: 'media', media: 'image' }, { key: 'file_url', label: 'Certificate PDF', type: 'media', media: 'pdf' }],
    blank: { category: 'fitness', title: e, issuer: e, date_label: e, recognition: e, certificate_no: '', details: e, image_url: '', file_url: '' },
  },
  {
    table: 'skills', label: 'Coaching Skills', icon: Sparkles, section: 'skills', titleKey: 'name', subtitle: (r) => String(r.category),
    fields: [{ key: 'category', label: 'Category', type: 'select', options: ['preparation', 'performance', 'health'] }, i18n('name', 'Skill', true)],
    blank: { category: 'preparation', name: e },
  },
  {
    table: 'personal_skills', label: 'Personal Skills', icon: User, section: 'skills', titleKey: 'name',
    fields: [i18n('name', 'Skill', true), { key: 'icon', label: 'Icon', type: 'select', options: icons }],
    blank: { name: e, icon: 'Flame' },
  },
  {
    table: 'languages', label: 'Languages', icon: Languages, section: 'skills', titleKey: 'name', subtitle: (r) => en(r.level),
    fields: [i18n('name', 'Language', true), { key: 'native_name', label: 'Name in its own script (e.g. Français)', type: 'text' }, i18n('level', 'Level (e.g. Fluent)')],
    blank: { name: e, native_name: '', level: e },
  },
  {
    table: 'gallery_items', label: 'Gallery', icon: Image, section: 'gallery', titleKey: 'caption', imageKey: 'media_url',
    subtitle: (r) => `${r.media_type} · ${r.category}`,
    fields: [{ key: 'media_type', label: 'Type', type: 'select', options: ['image', 'video'] },
      { key: 'category', label: 'Category', type: 'select', options: ['training', 'strength', 'functional', 'athletic', 'coaching', 'performance'] },
      { key: 'media_url', label: 'Image (or video poster / uploaded video)', type: 'media', media: 'image_video' },
      { key: 'video_url', label: 'Video link (YouTube, Vimeo or .mp4) — for videos', type: 'url' },
      i18n('caption', 'Caption'), i18n('alt', 'Alt text (describe the image for screen readers)')],
    blank: { media_type: 'image', category: 'training', media_url: '', video_url: '', caption: e, alt: e },
  },
  {
    table: 'social_links', label: 'Social Links', icon: Link2, section: 'contact', titleKey: 'platform', subtitle: (r) => String(r.url),
    fields: [{ key: 'platform', label: 'Platform', type: 'select', options: ['instagram', 'facebook', 'linkedin', 'youtube', 'tiktok', 'x', 'website'] },
      { key: 'url', label: 'URL (https://…)', type: 'url', required: true }],
    blank: { platform: 'instagram', url: '' },
  },
];

const stat = (n: number): Field[] => [
  { key: `s${n}_value`, label: `Stat ${n} — value (numbers animate)`, type: 'text' }, i18n(`s${n}_suffix`, `Stat ${n} — suffix`), i18n(`s${n}_label`, `Stat ${n} — label`),
];

export const SETTINGS: SettingsPage[] = [
  { slug: 'site', label: 'Site Settings', icon: Settings, section: 'home', blocks: [
    { key: 'general', title: 'Identity', fields: [i18n('name', 'Name'), i18n('title', 'Professional title')] },
    { key: 'gallery', title: 'Gallery', fields: [i18n('note', 'Gallery subtitle / note')] },
  ] },
  { slug: 'hero', label: 'Hero', icon: Home, section: 'home', blocks: [{ key: 'hero', fields: [
    i18n('eyebrow', 'Small text above headline'), i18n('line1', 'Headline line 1'), i18n('line2', 'Headline line 2'), i18n('line3', 'Headline line 3 (green)'),
    { key: 'intro', label: 'Introduction', type: 'i18n_textarea' }, i18n('badge', 'Certification badge'), i18n('location', 'Location'),
    { key: 'opportunity_visible', label: 'Show career-opportunity line (Oman / GCC)', type: 'bool' }, i18n('opportunity', 'Career-opportunity text'),
    { key: 'image_url', label: 'Hero image', type: 'media', media: 'image' }, i18n('image_alt', 'Hero image alt text'),
  ] }] },
  { slug: 'stats', label: 'Statistics', icon: BarChart3, section: 'home', blocks: [{ key: 'stats', fields: [...stat(1), ...stat(2), ...stat(3), ...stat(4)] }] },
  { slug: 'about', label: 'About', icon: User, section: 'about', blocks: [{ key: 'about', fields: [
    i18n('eyebrow', 'Small label'), i18n('title', 'Title'), { key: 'bio', label: 'Biography (blank line = new paragraph)', type: 'i18n_textarea' },
    { key: 'highlights', label: 'Highlights (one per line)', type: 'i18n_list' },
    { key: 'image_url', label: 'Image', type: 'media', media: 'image' }, i18n('image_alt', 'Image alt text'),
  ] }] },
  { slug: 'contact', label: 'Contact Information', icon: Phone, section: 'contact', blocks: [{ key: 'contact', fields: [
    i18n('eyebrow', 'Small label'), i18n('headline', 'Headline'), { key: 'subheadline', label: 'Sub-headline', type: 'i18n_textarea' },
    { key: 'phone', label: 'Phone (display)', type: 'text' }, { key: 'whatsapp', label: 'WhatsApp number (international, digits only)', type: 'text', help: 'e.g. 21692982663' },
    { key: 'email', label: 'Email', type: 'text' }, i18n('location', 'Location'), { key: 'background_url', label: 'Section background image', type: 'media', media: 'image' },
  ] }] },
  { slug: 'seo', label: 'SEO Settings', icon: Search, section: 'home', blocks: [{ key: 'seo', fields: [
    i18n('title', 'Page title'), { key: 'description', label: 'Meta description', type: 'i18n_textarea' }, i18n('keywords', 'Keywords (comma separated)'),
    { key: 'og_image', label: 'Social sharing image (1200×630)', type: 'media', media: 'image' }, { key: 'canonical', label: 'Canonical URL', type: 'url' },
  ] }] },
];

export const NAV: { to: string; label: string; icon: LucideIcon }[] = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard },
  ...SETTINGS.filter((s) => s.slug !== 'seo' && s.slug !== 'contact').map((s) => ({ to: `/admin/settings/${s.slug}`, label: s.label, icon: s.icon })),
  ...TABLES.filter((t) => t.table !== 'social_links').map((t) => ({ to: `/admin/content/${t.table}`, label: t.label, icon: t.icon })),
  { to: '/admin/settings/contact', label: 'Contact Information', icon: Phone },
  { to: '/admin/messages', label: 'Contact Messages', icon: Inbox },
  { to: '/admin/content/social_links', label: 'Social Links', icon: Globe2 },
  { to: '/admin/settings/seo', label: 'SEO Settings', icon: Search },
  { to: '/admin/account', label: 'Admin Account', icon: UserCog },
];
