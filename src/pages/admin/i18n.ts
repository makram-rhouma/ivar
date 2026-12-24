import { useCallback } from 'react';
import { useLang } from '../../i18n/LanguageContext';

// Admin UI strings are written in English in the code; this maps them to Arabic.
// Language (and RTL) is shared with the public site through LanguageProvider.
const AR: Record<string, string> = {
  // navigation & sections
  Overview: 'نظرة عامة', 'Site Settings': 'إعدادات الموقع', Hero: 'الواجهة الرئيسية', Statistics: 'الإحصائيات', About: 'نبذة',
  'Coaching Services': 'خدمات التدريب', 'Professional Experience': 'الخبرة المهنية', Certifications: 'الشهادات',
  'Coaching Skills': 'مهارات التدريب', 'Personal Skills': 'المهارات الشخصية', Languages: 'اللغات', Gallery: 'المعرض',
  'Contact Information': 'معلومات التواصل', 'Contact Messages': 'رسائل التواصل', 'Social Links': 'روابط التواصل الاجتماعي',
  'SEO Settings': 'إعدادات SEO', 'Admin Account': 'حساب المشرف',
  // field labels
  Title: 'العنوان', 'Short description': 'وصف قصير', 'Bullet points (one per line)': 'نقاط (نقطة في كل سطر)', Icon: 'الأيقونة',
  'Card image': 'صورة البطاقة', 'Role / title': 'المنصب / المسمّى', Organization: 'الجهة', Location: 'الموقع',
  'Start (e.g. 2023)': 'البداية (مثال: 2023)', 'End (e.g. 2025 / Present)': 'النهاية (مثال: 2025 / حتى الآن)',
  'Current position': 'المنصب الحالي', 'Responsibilities (one per line)': 'المهام (مهمة في كل سطر)', Group: 'المجموعة',
  '“additional” = non-fitness qualifications (e.g. languages)': '«إضافية» = مؤهلات خارج مجال اللياقة (مثل اللغات)',
  'Certificate title': 'عنوان الشهادة', 'Issuing organization': 'الجهة المانحة', Date: 'التاريخ', Recognition: 'الاعتراف',
  'Certificate ID / No.': 'رقم الشهادة', Details: 'التفاصيل', 'Certificate image': 'صورة الشهادة', 'Certificate PDF': 'ملف الشهادة (PDF)',
  Category: 'الفئة', Skill: 'المهارة', Language: 'اللغة', 'Name in its own script (e.g. Français)': 'الاسم بلغته الأصلية (مثال: Français)',
  'Level (e.g. Fluent)': 'المستوى (مثال: بطلاقة)', Type: 'النوع', 'Image (or video poster / uploaded video)': 'صورة (أو غلاف الفيديو / فيديو مرفوع)',
  'Video link (YouTube, Vimeo or .mp4) — for videos': 'رابط الفيديو (YouTube أو Vimeo أو mp4) — للفيديوهات', Caption: 'التعليق',
  'Alt text (describe the image for screen readers)': 'النص البديل (وصف الصورة لقارئات الشاشة)', Platform: 'المنصة', 'URL (https://…)': 'الرابط (https://…)',
  Identity: 'الهوية', Name: 'الاسم', 'Professional title': 'المسمّى المهني', 'Gallery subtitle / note': 'وصف / ملاحظة المعرض',
  'Small text above headline': 'نص صغير فوق العنوان', 'Headline line 1': 'سطر العنوان 1', 'Headline line 2': 'سطر العنوان 2',
  'Headline line 3 (green)': 'سطر العنوان 3 (أخضر)', Introduction: 'المقدّمة', 'Certification badge': 'شارة الاعتماد',
  'Show career-opportunity line (Oman / GCC)': 'إظهار سطر الفرص المهنية (عُمان / الخليج)', 'Career-opportunity text': 'نص الفرص المهنية',
  'Hero image': 'صورة الواجهة', 'Hero image alt text': 'النص البديل لصورة الواجهة', 'Small label': 'تسمية صغيرة',
  'Biography (blank line = new paragraph)': 'السيرة (سطر فارغ = فقرة جديدة)', 'Highlights (one per line)': 'أبرز النقاط (نقطة في كل سطر)',
  Image: 'الصورة', 'Image alt text': 'النص البديل للصورة', Headline: 'العنوان', 'Sub-headline': 'العنوان الفرعي', 'Phone (display)': 'الهاتف (للعرض)',
  'WhatsApp number (international, digits only)': 'رقم واتساب (دولي، أرقام فقط)', 'e.g. 96895793354': 'مثال: 96895793354', Email: 'البريد الإلكتروني',
  'Section background image': 'صورة خلفية القسم', 'Page title': 'عنوان الصفحة', 'Meta description': 'الوصف التعريفي',
  'Keywords (comma separated)': 'الكلمات المفتاحية (مفصولة بفواصل)', 'Social sharing image (1200×630)': 'صورة المشاركة الاجتماعية (1200×630)',
  'Canonical URL': 'الرابط الأساسي (Canonical)', 'Published (visible on the public site)': 'منشور (ظاهر على الموقع العام)',
  // select options
  fitness: 'لياقة بدنية', additional: 'إضافية', preparation: 'الإعداد البدني', performance: 'الأداء', health: 'الصحة',
  image: 'صورة', video: 'فيديو', training: 'تدريب', strength: 'قوة', functional: 'وظيفي', athletic: 'رياضي', coaching: 'إشراف تدريبي', website: 'موقع ويب',
  // shell
  'AB Admin': 'لوحة AB', 'Portfolio CMS': 'إدارة محتوى الموقع', 'View website': 'عرض الموقع', 'Preview drafts': 'معاينة المسودات',
  'Log out': 'تسجيل الخروج', 'Open menu': 'فتح القائمة', 'Close menu': 'إغلاق القائمة', Account: 'الحساب', Admin: 'الإدارة', 'Not found.': 'غير موجود.',
  Website: 'الموقع', Preview: 'معاينة', Menu: 'القائمة', Messages: 'الرسائل', 'Back to website': 'العودة إلى الموقع',
  'Access denied': 'تم رفض الوصول', '{email} is not an authorized administrator.': '{email} ليس مشرفًا مخوّلًا.', 'Sign out': 'تسجيل الخروج',
  // login
  'Admin sign in': 'دخول المشرف', 'Reset password': 'إعادة تعيين كلمة المرور', 'Manage the portfolio content.': 'إدارة محتوى الموقع.',
  'We will email you a secure reset link.': 'سنرسل إليك رابطًا آمنًا عبر البريد الإلكتروني.', Password: 'كلمة المرور', 'Sign in': 'دخول',
  'Send reset link': 'إرسال رابط الاستعادة', 'Forgot password?': 'نسيت كلمة المرور؟', 'Back to sign in': 'العودة لتسجيل الدخول',
  'Invalid email or password.': 'البريد الإلكتروني أو كلمة المرور غير صحيحة.', 'If this account exists, a reset link has been sent.': 'إذا كان الحساب موجودًا فقد أُرسل رابط الاستعادة.',
  'Use at least 10 characters.': 'استخدم 10 أحرف على الأقل.', 'Password updated.': 'تم تحديث كلمة المرور.',
  'Open this page from the link in your reset email. The link may have expired — request a new one.': 'افتح هذه الصفحة من الرابط في بريد الاستعادة. ربما انتهت صلاحيته — اطلب رابطًا جديدًا.',
  'Choose a new password': 'اختر كلمة مرور جديدة', 'New password (min 10 chars)': 'كلمة المرور الجديدة (10 أحرف على الأقل)', 'New password': 'كلمة المرور الجديدة',
  'Update password': 'تحديث كلمة المرور',
  // content lists
  '{n} items · drafts are hidden from the public site': '{n} عنصر · المسودات مخفية عن الموقع العام', 'Loading…': 'جارٍ التحميل…', 'Add new': 'إضافة جديد',
  'Search…': 'بحث…', Search: 'بحث', all: 'الكل', published: 'منشور', draft: 'مسودة', Untitled: 'بدون عنوان', Published: 'منشور', Draft: 'مسودة',
  'Move up': 'تحريك للأعلى', 'Move down': 'تحريك للأسفل', Unpublish: 'إلغاء النشر', Publish: 'نشر', Edit: 'تعديل', Delete: 'حذف',
  'Nothing here yet.': 'لا يوجد شيء بعد.', 'New — {label}': 'جديد — {label}', 'Edit — {label}': 'تعديل — {label}', Cancel: 'إلغاء', Save: 'حفظ',
  'Created.': 'تم الإنشاء.', 'Saved.': 'تم الحفظ.', 'Delete this item?': 'حذف هذا العنصر؟',
  '“{title}” and its uploaded files will be permanently removed.': 'سيُحذف «{title}» وملفاته المرفوعة نهائيًا.', 'Deleted.': 'تم الحذف.',
  'Unpublished.': 'تم إلغاء النشر.', 'Published.': 'تم النشر.', 'Unknown section.': 'قسم غير معروف.',
  'Unknown settings page.': 'صفحة إعدادات غير معروفة.', 'View site': 'عرض الموقع', 'Save changes': 'حفظ التغييرات', 'Saved — changes are live.': 'تم الحفظ — التغييرات منشورة الآن.',
  // fields
  'Open PDF': 'فتح PDF', Replace: 'استبدال', Upload: 'رفع', Remove: 'إزالة', '…or paste a URL': '…أو الصق رابطًا', 'File uploaded — save to apply.': 'تم رفع الملف — احفظ للتطبيق.',
  '{label} is required.': '{label} مطلوب.', '{label} is required (at least in English).': '{label} مطلوب (بالإنجليزية على الأقل).',
  '{label} must start with https://': '{label} يجب أن يبدأ بـ https://', Confirm: 'تأكيد', Dismiss: 'إغلاق', Close: 'إغلاق',
  // messages
  inbox: 'الوارد', unread: 'غير مقروءة', read: 'مقروءة', archived: 'مؤرشفة', 'Search name, email, text…': 'ابحث بالاسم أو البريد أو النص…',
  'Search messages': 'بحث في الرسائل', '(no subject)': '(بدون موضوع)', 'No messages.': 'لا توجد رسائل.', Message: 'رسالة', Reply: 'رد',
  Unread: 'غير مقروءة', Read: 'مقروءة', Restore: 'استعادة', Archive: 'أرشفة', 'Marked unread.': 'عُلّمت كغير مقروءة.', 'Marked read.': 'عُلّمت كمقروءة.',
  'Restored to inbox.': 'أُعيدت إلى الوارد.', 'Archived.': 'تمت الأرشفة.', 'Delete message?': 'حذف الرسالة؟',
  'From {name}. This cannot be undone.': 'من {name}. لا يمكن التراجع عن ذلك.', 'Message deleted.': 'تم حذف الرسالة.',
  // overview & account
  Dashboard: 'لوحة التحكم', 'Welcome back.': 'مرحبًا بعودتك.',
  'Everything on the public portfolio is managed from here, in English and Arabic.': 'كل محتوى الموقع يُدار من هنا، بالإنجليزية والعربية.',
  'Unread messages': 'رسائل غير مقروءة', '{n} draft': '{n} مسودة', 'Recent messages': 'أحدث الرسائل', 'View all': 'عرض الكل',
  'No messages yet.': 'لا توجد رسائل بعد.', 'Quick actions': 'إجراءات سريعة', 'Add certificate': 'إضافة شهادة', 'Upload to gallery': 'رفع إلى المعرض',
  'Add experience': 'إضافة خبرة', Administrator: 'المشرف',
  'Admin rights come from the admin_users table and are enforced by database policies. New admins can only be added from the Supabase SQL editor.':
    'تأتي صلاحيات المشرف من جدول admin_users وتفرضها سياسات قاعدة البيانات. لا يمكن إضافة مشرفين جدد إلا من محرر SQL في Supabase.',
  'Change password': 'تغيير كلمة المرور', 'Confirm new password': 'تأكيد كلمة المرور الجديدة', 'Passwords do not match.': 'كلمتا المرور غير متطابقتين.',
};
for (let n = 1; n <= 4; n++) {
  AR[`Stat ${n} — value (numbers animate)`] = `الإحصائية ${n} — القيمة (الأرقام متحركة)`;
  AR[`Stat ${n} — suffix`] = `الإحصائية ${n} — اللاحقة`;
  AR[`Stat ${n} — label`] = `الإحصائية ${n} — التسمية`;
}

export type T = (s: string, vars?: Record<string, string | number>) => string;

export function translate(lang: string, s: string, vars?: Record<string, string | number>) {
  const out = (lang === 'ar' && AR[s]) || s;
  return vars ? out.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? '')) : out;
}

export function useT() {
  const { lang, rtl, setLang } = useLang();
  const t: T = useCallback((s, vars) => translate(lang, s, vars), [lang]);
  return { t, lang, rtl, setLang };
}
