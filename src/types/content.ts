import type defaults from '../content/defaults.json';

type D = typeof defaults;
export type I18n = Record<string, string>;
export type I18nList = Record<string, string[]>;
export interface RowMeta { id: string; sort_order: number; is_published: boolean; created_at?: string; updated_at?: string }

export type Settings = D['settings'];
export type Service = D['services'][number] & RowMeta;
export type Experience = D['experiences'][number] & RowMeta;
export type Certification = D['certifications'][number] & RowMeta & { image_url?: string; file_url?: string };
export type Skill = D['skills'][number] & RowMeta;
export type PersonalSkill = D['personal_skills'][number] & RowMeta;
export type Language = D['languages'][number] & RowMeta;
export type GalleryItem = D['gallery_items'][number] & RowMeta;
export interface SocialLink extends RowMeta { platform: string; url: string }
export interface ContactMessage {
  id: string; full_name: string; email: string; phone: string; subject: string; message: string;
  is_read: boolean; is_archived: boolean; created_at: string;
}

export interface Portfolio {
  settings: Settings;
  services: Service[];
  experiences: Experience[];
  certifications: Certification[];
  skills: Skill[];
  personal_skills: PersonalSkill[];
  languages: Language[];
  gallery_items: GalleryItem[];
  social_links: SocialLink[];
}
