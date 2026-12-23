// Fixed interface strings. Editable content lives in Supabase as {en, ar} objects.
const en = {
  nav_home: 'Home', nav_about: 'About', nav_coaching: 'Coaching', nav_experience: 'Experience',
  nav_certifications: 'Certifications', nav_skills: 'Skills', nav_gallery: 'Gallery', nav_contact: 'Contact', nav_more: 'More', dock_certs: 'Credentials', admin_login: 'Admin login', admin_hint: 'Manage portfolio content',
  contact_me: 'Contact Me', explore: 'Explore My Experience', menu: 'Menu', close: 'Close', language: 'Language', switch_lang: 'العربية',
  snapshot: 'Professional Snapshot',
  services_eyebrow: 'Professional Services', services_title: 'Coaching Services',
  services_sub: 'Structured, science-based coaching for individuals and athletes — from first session to full season.',
  exp_eyebrow: 'Career', exp_title: 'Professional Experience', current: 'Current',
  cert_eyebrow: 'Credentials', cert_title: 'Certifications', cert_sub: 'Verified training and coaching qualifications.',
  cert_additional: 'Additional Qualifications', cert_no: 'Certificate No.', view_cert: 'View certificate',
  skills_eyebrow: 'Expertise', skills_title: 'Coaching Skills',
  cat_preparation: 'Athletic & Physical Preparation', cat_performance: 'Performance', cat_health: 'Health & Recovery',
  personal_title: 'Personal Skills', languages_title: 'Languages',
  gallery_eyebrow: 'In Action', gallery_title: 'Training Gallery', all: 'All',
  gcat_training: 'Training', gcat_strength: 'Strength', gcat_functional: 'Functional', gcat_athletic: 'Athletic Prep', gcat_coaching: 'Coaching', gcat_performance: 'Performance',
  call_now: 'Call Now', send_email: 'Send Email', whatsapp: 'WhatsApp', send_message: 'Send a Message',
  phone: 'Phone', email: 'Email', location: 'Location',
  f_name: 'Full Name', f_email: 'Email', f_phone: 'Phone (optional)', f_subject: 'Subject', f_message: 'Message',
  f_send: 'Send Message', f_sending: 'Sending…', f_success: 'Thank you — your message has been sent. Amine will get back to you soon.',
  f_error: 'Something went wrong. Please try again or contact directly by email.', f_rate: 'Too many messages. Please try again later.',
  f_offline: 'The form is not connected yet. Please use email or WhatsApp.',
  v_name: 'Please enter your full name.', v_email: 'Please enter a valid email.', v_message: 'Message must be at least 10 characters.',
  footer_nav: 'Navigation', footer_contact: 'Contact', footer_follow: 'Follow', rights: 'All rights reserved.',
  back_top: 'Back to top', preview_banner: 'Preview mode — unpublished content is visible.',
  skip: 'Skip to content', not_found: 'Page not found', go_home: 'Back to home',
};
type Dict = typeof en;
const ar: Dict = {
  nav_home: 'الرئيسية', nav_about: 'نبذة', nav_coaching: 'التدريب', nav_experience: 'الخبرة',
  nav_certifications: 'الشهادات', nav_skills: 'المهارات', nav_gallery: 'المعرض', nav_contact: 'تواصل', nav_more: 'المزيد', dock_certs: 'الشهادات', admin_login: 'دخول المشرف', admin_hint: 'إدارة محتوى الموقع',
  contact_me: 'تواصل معي', explore: 'اكتشف خبرتي', menu: 'القائمة', close: 'إغلاق', language: 'اللغة', switch_lang: 'English',
  snapshot: 'لمحة مهنية',
  services_eyebrow: 'خدمات احترافية', services_title: 'خدمات التدريب',
  services_sub: 'تدريب منظّم قائم على أسس علمية للأفراد والرياضيين — من الحصة الأولى إلى الموسم الكامل.',
  exp_eyebrow: 'المسيرة', exp_title: 'الخبرة المهنية', current: 'حالياً',
  cert_eyebrow: 'المؤهلات', cert_title: 'الشهادات', cert_sub: 'مؤهلات موثّقة في التدريب والإعداد البدني.',
  cert_additional: 'مؤهلات إضافية', cert_no: 'رقم الشهادة', view_cert: 'عرض الشهادة',
  skills_eyebrow: 'الخبرات', skills_title: 'مهارات التدريب',
  cat_preparation: 'الإعداد البدني والرياضي', cat_performance: 'الأداء', cat_health: 'الصحة والاستشفاء',
  personal_title: 'المهارات الشخصية', languages_title: 'اللغات',
  gallery_eyebrow: 'في الميدان', gallery_title: 'معرض التدريب', all: 'الكل',
  gcat_training: 'تدريب', gcat_strength: 'قوة', gcat_functional: 'وظيفي', gcat_athletic: 'إعداد بدني', gcat_coaching: 'إشراف', gcat_performance: 'أداء',
  call_now: 'اتصل الآن', send_email: 'أرسل بريداً', whatsapp: 'واتساب', send_message: 'أرسل رسالة',
  phone: 'الهاتف', email: 'البريد الإلكتروني', location: 'الموقع',
  f_name: 'الاسم الكامل', f_email: 'البريد الإلكتروني', f_phone: 'الهاتف (اختياري)', f_subject: 'الموضوع', f_message: 'الرسالة',
  f_send: 'إرسال الرسالة', f_sending: 'جارٍ الإرسال…', f_success: 'شكراً لك — تم إرسال رسالتك. سيتواصل معك أمين قريباً.',
  f_error: 'حدث خطأ ما. يرجى المحاولة مجدداً أو التواصل مباشرة عبر البريد الإلكتروني.', f_rate: 'عدد كبير من الرسائل. يرجى المحاولة لاحقاً.',
  f_offline: 'النموذج غير متصل بعد. يرجى استخدام البريد الإلكتروني أو واتساب.',
  v_name: 'يرجى إدخال اسمك الكامل.', v_email: 'يرجى إدخال بريد إلكتروني صحيح.', v_message: 'يجب ألا تقل الرسالة عن 10 أحرف.',
  footer_nav: 'التنقل', footer_contact: 'التواصل', footer_follow: 'تابعني', rights: 'جميع الحقوق محفوظة.',
  back_top: 'العودة للأعلى', preview_banner: 'وضع المعاينة — المحتوى غير المنشور ظاهر.',
  skip: 'انتقل إلى المحتوى', not_found: 'الصفحة غير موجودة', go_home: 'العودة إلى الرئيسية',
};
export const UI = { en, ar };
export type UIKey = keyof Dict;
export const LANGS = ['en', 'ar'] as const;
export type Lang = (typeof LANGS)[number];
export const RTL: Record<Lang, boolean> = { en: false, ar: true };

/** Pick a translation, falling back to English so nothing renders blank. */
export const pick = (v: Record<string, string> | undefined, lang: string) => (v?.[lang]?.trim() ? v[lang] : v?.en ?? '');
export const pickList = (v: Record<string, string[]> | undefined, lang: string) => (v?.[lang]?.length ? v[lang] : v?.en ?? []);
