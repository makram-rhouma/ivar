// Single source of truth for the CV content. `npm run seed` writes src/content/defaults.json + supabase/seed.sql from it.
const U = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&q=75`;
const t = (en, ar) => ({ en, ar });
const L = (pairs) => ({ en: pairs.map((p) => p[0]), ar: pairs.map((p) => p[1]) });

export const IMG = {
  hero: U('photo-1641337221253-fdc7237f6b61'),
  about: U('photo-1581009137042-c552e485697a'),
  contactBg: U('photo-1778828494354-9b717d36dc99'),
};

export const defaults = {
  settings: {
    general: {
      name: t('AMINE BEN NACEUR', 'أمين بن ناصر'),
      title: t('Physical Trainer | Personal Trainer | Fitness Coach', 'مدرّب إعداد بدني | مدرّب شخصي | مدرّب لياقة بدنية'),
    },
    hero: {
      eyebrow: t('Train Smarter. Move Stronger. Perform Better.', 'تدرّب بذكاء. تحرّك بقوة. تألّق في أدائك.'),
      line1: t('BUILD STRENGTH.', 'ابنِ قوّتك.'),
      line2: t('UNLOCK PERFORMANCE.', 'أطلق أداءك.'),
      line3: t('BECOME YOUR BEST.', 'كن أفضل نسخة من نفسك.'),
      intro: t(
        'Certified Physical Trainer, Personal Trainer and Fitness Coach with 3 years of experience in athletic preparation and personalized coaching.',
        'مدرّب إعداد بدني ومدرّب شخصي ومدرّب لياقة بدنية معتمد، بخبرة 3 سنوات في الإعداد البدني للرياضيين والتدريب الشخصي المخصّص.'
      ),
      badge: t('EQF LEVEL 4 CERTIFIED — EUROPEACTIVE / EREPS RECOGNIZED', 'معتمد بالمستوى الرابع EQF — معترف به من EuropeActive / EREPS'),
      location: t('Tunis, Tunisia', 'تونس العاصمة، تونس'),
      opportunity_visible: true,
      opportunity: t('Open to career opportunities in Oman & the GCC', 'منفتح على الفرص المهنية في سلطنة عُمان ودول الخليج'),
      image_url: IMG.hero,
      image_alt: t('Athlete performing a dumbbell curl in a dark premium gym (illustrative image)', 'رياضي يؤدي تمرين الدمبل في صالة رياضية (صورة توضيحية)'),
    },
    stats: {
      s1_value: '3', s1_suffix: t('Years', 'سنوات'), s1_label: t('Professional experience', 'من الخبرة المهنية'),
      s2_value: 'EQF 4', s2_suffix: t('', ''), s2_label: t('Certified Personal Trainer', 'مدرّب شخصي معتمد'),
      s3_value: '2023', s3_suffix: t('– Now', '– الآن'), s3_label: t('Professional journey', 'المسيرة المهنية'),
      s4_value: '4', s4_suffix: t('Languages', 'لغات'), s4_label: t('Arabic · French · English · Italian', 'العربية · الفرنسية · الإنجليزية · الإيطالية'),
    },
    about: {
      eyebrow: t('About Amine', 'عن أمين'),
      title: t('BEYOND TRAINING. BUILT FOR PERFORMANCE.', 'أبعد من التدريب. مصمَّم للأداء.'),
      bio: t(
        'Physical Trainer and Personal Trainer, certified EQF Level 4 and recognized by EuropeActive, with 3 years of experience in athletic preparation and private coaching.\n\nExperienced in designing structured, science-based training programs focused on improving strength, speed, endurance and body composition while reducing injury risk.\n\nPassionate about motivating people, building lasting healthy habits and delivering measurable progress in individual and team training environments.',
        'مدرّب إعداد بدني ومدرّب شخصي معتمد بالمستوى الرابع من الإطار الأوروبي للمؤهلات (EQF) ومعترف به من EuropeActive، بخبرة 3 سنوات في الإعداد البدني للرياضيين والتدريب الخاص.\n\nخبرة في تصميم برامج تدريبية منظّمة قائمة على أسس علمية، تركّز على تطوير القوة والسرعة والتحمّل وتحسين تركيب الجسم مع الحدّ من خطر الإصابات.\n\nشغوف بتحفيز الأشخاص وبناء عادات صحية دائمة وتحقيق تقدّم ملموس وقابل للقياس، سواء في التدريب الفردي أو الجماعي.'
      ),
      highlights: L([
        ['Science-based training', 'تدريب قائم على أسس علمية'],
        ['Athletic preparation', 'الإعداد البدني للرياضيين'],
        ['Personalized coaching', 'تدريب شخصي مخصّص'],
        ['Performance development', 'تطوير الأداء'],
        ['Injury prevention', 'الوقاية من الإصابات'],
        ['Client motivation', 'تحفيز المتدرّبين'],
      ]),
      image_url: IMG.about,
      image_alt: t('Athlete training with suspension straps (illustrative image)', 'رياضي يتدرّب بأحزمة التعليق (صورة توضيحية)'),
    },
    gallery: {
      note: t('Illustrative training imagery — Amine’s own session photos will replace these.', 'صور تدريبية توضيحية — سيتم استبدالها بصور حصص أمين الخاصة.'),
    },
    contact: {
      eyebrow: t('Get in touch', 'تواصل معي'),
      headline: t("LET'S BUILD YOUR NEXT LEVEL.", 'لنصنع معاً مستواك القادم.'),
      subheadline: t(
        'Available for personal training, athletic preparation and coaching roles. Reach out by phone, email, WhatsApp or the form.',
        'متاح للتدريب الشخصي والإعداد البدني والوظائف التدريبية. تواصل عبر الهاتف أو البريد الإلكتروني أو واتساب أو النموذج.'
      ),
      phone: '+968 9579 3354',
      whatsapp: '96895793354',
      email: 'coachamine.bennaceur@gmail.com',
      location: t('Tunis, Tunisia', 'تونس العاصمة، تونس'),
      background_url: IMG.contactBg,
    },
    seo: {
      title: t('Amine Ben Naceur — Personal Trainer, Physical Trainer & Fitness Coach', 'أمين بن ناصر — مدرّب شخصي ومدرّب إعداد بدني ومدرّب لياقة بدنية'),
      description: t(
        'EQF Level 4 certified Personal Trainer and Physical Trainer (EuropeActive / EREPS) with 3 years of experience in strength & conditioning, athletic preparation and personal training. Based in Tunis, open to opportunities in Oman and the GCC.',
        'مدرّب شخصي ومدرّب إعداد بدني معتمد بالمستوى الرابع EQF (EuropeActive / EREPS) بخبرة 3 سنوات في القوة والتكييف البدني والإعداد البدني والتدريب الشخصي. مقيم في تونس ومنفتح على الفرص في سلطنة عُمان ودول الخليج.'
      ),
      keywords: t(
        'Personal Trainer, Physical Trainer, Fitness Coach, Athletic Performance Coach, Strength and Conditioning, Sports Physical Preparation, Personal Trainer Oman',
        'مدرب شخصي, مدرب إعداد بدني, مدرب لياقة بدنية, القوة والتكييف البدني, الإعداد البدني, مدرب شخصي عمان'
      ),
      og_image: `${IMG.hero}&w=1200&h=630`,
      canonical: 'https://ivar-portfilio.netlify.app/',
    },
  },

  services: [
    { icon: 'UserCheck', image_url: U('photo-1648542036561-e1d66a5ae2b1'), title: t('Personal Training', 'التدريب الشخصي'),
      description: t('One-to-one coaching built around your goals, level and schedule.', 'تدريب فردي مصمَّم حول أهدافك ومستواك وجدولك.'),
      bullets: L([['One-to-one coaching', 'تدريب فردي'], ['Personalized training plans', 'خطط تدريب مخصّصة'], ['Goal-oriented coaching', 'تدريب موجَّه نحو الأهداف']]) },
    { icon: 'Medal', image_url: U('photo-1461897104016-0b3b00cc81ee'), title: t('Athletic & Physical Preparation', 'الإعداد البدني والرياضي'),
      description: t('Structured physical preparation for athletes across the full season.', 'إعداد بدني منظّم للرياضيين على امتداد الموسم كاملاً.'),
      bullets: L([['Athletic conditioning', 'التأهيل البدني الرياضي'], ['Pre-season preparation', 'الإعداد لما قبل الموسم'], ['In-season and off-season planning', 'التخطيط خلال الموسم وخارجه']]) },
    { icon: 'Dumbbell', image_url: U('photo-1517836357463-d25dfeac3438'), title: t('Strength & Conditioning', 'القوة والتكييف البدني'),
      description: t('Build strength and power on a solid, progressive foundation.', 'بناء القوة والقدرة الانفجارية على أساس متين وتدريجي.'),
      bullets: L([['Strength development', 'تطوير القوة'], ['Power training', 'تدريب القدرة الانفجارية'], ['Structured physical preparation', 'إعداد بدني منظّم']]) },
    { icon: 'Zap', image_url: U('photo-1601646721773-8a73c6739bcf'), title: t('Speed, Agility & Plyometrics', 'السرعة والرشاقة والتمارين البليومترية'),
      description: t('Faster, sharper, more explosive — assessed and progressed.', 'أسرع وأكثر رشاقة وانفجارية — مع تقييم وتطوّر مستمر.'),
      bullets: L([['Speed development', 'تطوير السرعة'], ['Agility work', 'تمارين الرشاقة'], ['Sprint and jump assessments', 'اختبارات العدو والقفز']]) },
    { icon: 'HeartPulse', image_url: U('photo-1599058917212-d750089bc07e'), title: t('Endurance & Functional Training', 'التحمّل والتدريب الوظيفي'),
      description: t('Conditioning that carries over to sport and daily life.', 'لياقة تنعكس على الأداء الرياضي والحياة اليومية.'),
      bullets: L([['Cardio', 'تمارين الكارديو'], ['HIIT', 'التدريب المتقطّع عالي الشدة (HIIT)'], ['Functional training', 'التدريب الوظيفي'], ['Circuit training', 'التدريب الدائري']]) },
    { icon: 'Flame', image_url: U('photo-1583454110551-21f2fa2afe61'), title: t('Body Recomposition', 'إعادة تشكيل الجسم'),
      description: t('Programs for fat loss, muscle gain and overall fitness.', 'برامج لخسارة الدهون وبناء العضلات واللياقة العامة.'),
      bullets: L([['Fat-loss training', 'تدريب لخسارة الدهون'], ['Muscle-gain programs', 'برامج بناء العضلات'], ['Toning', 'شدّ الجسم'], ['General fitness', 'اللياقة العامة']]) },
    { icon: 'Move', image_url: U('photo-1562771379-eafdca7a02f8'), title: t('Mobility & Injury Prevention', 'المرونة والوقاية من الإصابات'),
      description: t('Move better and stay available to train.', 'تحرّك بشكل أفضل وحافظ على جاهزيتك للتدريب.'),
      bullets: L([['Mobility sessions', 'جلسات المرونة الحركية'], ['Warm-up routines', 'روتين الإحماء'], ['Recovery routines', 'روتين الاستشفاء'], ['Core stability', 'ثبات الجذع'], ['Return-to-play reconditioning', 'إعادة التأهيل البدني للعودة إلى اللعب']]) },
    { icon: 'Apple', image_url: U('photo-1600026453194-11ae289732b8'), title: t('Nutrition & Lifestyle Guidance', 'إرشادات التغذية ونمط الحياة'),
      description: t('Basic guidance that supports your training — not a medical or dietetic service.', 'إرشادات أساسية تدعم تدريبك — وليست خدمة طبية أو تغذية علاجية.'),
      bullets: L([['Basic nutrition guidance', 'إرشادات تغذية أساسية'], ['Healthy lifestyle habits', 'عادات حياة صحية'], ['Training consistency', 'الانتظام في التدريب']]) },
  ],

  experiences: [
    { role: t('Personal Trainer & Fitness Coach', 'مدرّب شخصي ومدرّب لياقة بدنية'), company: 'Body Forme',
      location: t('Bab El Fellah, Tunis', 'باب الفلّة، تونس'), start_label: '2025', end_label: t('Present', 'حتى الآن'), is_current: true,
      responsibilities: L([
        ['Deliver one-to-one private coaching sessions tailored to fat loss, muscle gain, toning and general fitness goals.', 'تقديم حصص تدريب خاصة فردية مصمّمة حسب أهداف كل متدرّب: خسارة الدهون، بناء العضلات، شدّ الجسم واللياقة العامة.'],
        ['Conduct initial assessments including body measurements, posture, mobility and fitness level.', 'إجراء تقييمات أولية تشمل قياسات الجسم والقوام والمرونة الحركية ومستوى اللياقة.'],
        ['Track client progress through regular check-ins.', 'متابعة تقدّم المتدرّبين من خلال جلسات تقييم منتظمة.'],
        ['Design personalized training plans combining strength, cardio, HIIT and functional training.', 'تصميم خطط تدريب مخصّصة تجمع بين القوة والكارديو وتمارين HIIT والتدريب الوظيفي.'],
        ['Provide basic nutrition and lifestyle guidance.', 'تقديم إرشادات أساسية حول التغذية ونمط الحياة.'],
        ['Develop strong client relationships through motivation, follow-up and professional communication.', 'بناء علاقات قوية مع المتدرّبين من خلال التحفيز والمتابعة والتواصل المهني.'],
      ]) },
    { role: t('Physical Trainer (Préparateur Physique)', 'مُعِدّ بدني (Préparateur Physique)'), company: 'Sporting Side ASS',
      location: t('Tunis', 'تونس'), start_label: '2023', end_label: t('2025', '2025'), is_current: false,
      responsibilities: L([
        ['Plan and deliver physical preparation for athletes across pre-season, in-season and off-season periods.', 'تخطيط وتنفيذ الإعداد البدني للرياضيين خلال فترات ما قبل الموسم وأثناءه وخارجه.'],
        ['Build periodized programs for strength, power, speed, agility and endurance.', 'بناء برامج تدريب دورية لتطوير القوة والقدرة الانفجارية والسرعة والرشاقة والتحمّل.'],
        ['Conduct sprint, jump and agility assessments.', 'إجراء اختبارات العدو والقفز والرشاقة.'],
        ['Lead warm-up, injury-prevention and recovery routines.', 'قيادة روتين الإحماء والوقاية من الإصابات والاستشفاء.'],
        ['Use stretching, mobility and core stability exercises.', 'توظيف تمارين الإطالة والمرونة الحركية وثبات الجذع.'],
        ['Coordinate with coaching and medical staff on individual reconditioning plans.', 'التنسيق مع الطاقم الفني والطبي بشأن خطط إعادة التأهيل الفردية.'],
        ['Align physical preparation with tactical objectives.', 'مواءمة الإعداد البدني مع الأهداف التكتيكية.'],
      ]) },
  ],

  certifications: [
    { category: 'fitness', title: t('Certified Personal Trainer — EQF Level 4', 'مدرّب شخصي معتمد — المستوى الرابع EQF'), issuer: t('Classic Fitness Academy', 'Classic Fitness Academy'),
      recognition: t('EuropeActive / EREPS recognized', 'معترف به من EuropeActive / EREPS'), date_label: t('July 2025', 'يوليو 2025'), certificate_no: 'CFA/CPT/10933', details: t('', '') },
    { category: 'fitness', title: t('Sports Coaching (Coaching Sportif) — 9-month diploma', 'دبلوم التدريب الرياضي (Coaching Sportif) — 9 أشهر'), issuer: t('Institut de Formation Afro-Tunisien (IFAT)', 'المعهد الأفرو-تونسي للتكوين (IFAT)'),
      recognition: t('', ''), date_label: t('2025', '2025'), certificate_no: '', details: t('Includes a 2-month internship · Mention: Assez Bien', 'يتضمّن تربّصاً لمدة شهرين · الملاحظة: حسن (Assez Bien)') },
    { category: 'fitness', title: t('Fitness Coach · Functional Trainer · Floor Coach', 'مدرّب لياقة · مدرّب تدريب وظيفي · مدرّب قاعة'), issuer: t('IFAT', 'IFAT'),
      recognition: t('', ''), date_label: t('August 2025', 'أغسطس 2025'), certificate_no: '', details: t('7-month training programs with final exams', 'برامج تكوينية لمدة 7 أشهر مع امتحانات نهائية') },
    { category: 'fitness', title: t('Circuit Training — Cross, AMRAP, EMOM', 'التدريب الدائري — Cross وAMRAP وEMOM'), issuer: t('IFAT', 'IFAT'),
      recognition: t('', ''), date_label: t('August 2025', 'أغسطس 2025'), certificate_no: '', details: t('', '') },
    { category: 'fitness', title: t('Certified Personal Trainer (CPT)', 'مدرّب شخصي معتمد (CPT)'), issuer: t('FitDash-NZ Academy of Sports Science', 'FitDash-NZ Academy of Sports Science'),
      recognition: t('', ''), date_label: t('December 2022', 'ديسمبر 2022'), certificate_no: '000010209', details: t('', '') },
    { category: 'fitness', title: t('Certified Fitness Gym Instructor', 'مدرّب قاعة لياقة بدنية معتمد'), issuer: t('FitDash-NZ Academy of Sports Science', 'FitDash-NZ Academy of Sports Science'),
      recognition: t('', ''), date_label: t('December 2022', 'ديسمبر 2022'), certificate_no: '000020139', details: t('', '') },
    { category: 'additional', title: t('Italian Language Certificate — Level A2', 'شهادة اللغة الإيطالية — المستوى A2'), issuer: t('Società Dante Alighieri, Comitato di Tunisi', 'Società Dante Alighieri، لجنة تونس'),
      recognition: t('', ''), date_label: t('2024', '2024'), certificate_no: '', details: t('', '') },
  ],

  skills: [
    ['preparation', 'Athletic & Physical Preparation', 'الإعداد البدني والرياضي'],
    ['preparation', 'Strength & Conditioning', 'القوة والتكييف البدني'],
    ['preparation', 'Personalized Training Programs', 'برامج تدريب مخصّصة'],
    ['preparation', 'Periodization & Season Planning', 'التخطيط الدوري وتخطيط الموسم'],
    ['preparation', 'Fitness Testing & Assessment', 'اختبارات وتقييم اللياقة'],
    ['performance', 'Speed, Agility & Plyometrics', 'السرعة والرشاقة والتمارين البليومترية'],
    ['performance', 'Endurance & HIIT', 'التحمّل وتمارين HIIT'],
    ['performance', 'Functional Training', 'التدريب الوظيفي'],
    ['performance', 'Exercise Technique', 'تقنية أداء التمارين'],
    ['health', 'Weight Loss & Body Recomposition', 'خسارة الوزن وإعادة تشكيل الجسم'],
    ['health', 'Injury Prevention & Mobility', 'الوقاية من الإصابات والمرونة الحركية'],
    ['health', 'Return-to-Play Reconditioning', 'إعادة التأهيل للعودة إلى اللعب'],
    ['health', 'Nutrition & Lifestyle Guidance', 'إرشادات التغذية ونمط الحياة'],
    ['health', 'First Aid Awareness', 'الوعي بالإسعافات الأولية'],
  ].map(([category, en, ar]) => ({ category, name: t(en, ar) })),

  personal_skills: [
    ['Flame', 'Motivation & Client Coaching', 'التحفيز ومرافقة المتدرّبين'],
    ['MessageCircle', 'Professional Communication', 'التواصل المهني'],
    ['Handshake', 'Customer Service & Client Relations', 'خدمة العملاء والعلاقات معهم'],
    ['Users', 'Teamwork & Collaboration', 'العمل الجماعي والتعاون'],
    ['ShieldCheck', 'Conflict Handling & Courtesy', 'إدارة الخلافات واللباقة'],
    ['Lightbulb', 'Problem Solving & Adaptability', 'حلّ المشكلات والقدرة على التكيّف'],
    ['CalendarCheck', 'Organization & Scheduling', 'التنظيم والجدولة'],
    ['Clock', 'Time Management', 'إدارة الوقت'],
    ['Gauge', 'Working Under Pressure', 'العمل تحت الضغط'],
    ['Globe', 'Multicultural Environments', 'العمل في بيئات متعددة الثقافات'],
  ].map(([icon, en, ar]) => ({ icon, name: t(en, ar) })),

  languages: [
    ['العربية', 'Arabic', 'العربية', 'Native', 'اللغة الأم'],
    ['Français', 'French', 'الفرنسية', 'Fluent', 'بطلاقة'],
    ['English', 'English', 'الإنجليزية', 'Fluent', 'بطلاقة'],
    ['Italiano', 'Italian', 'الإيطالية', 'Intermediate (A2)', 'متوسط (A2)'],
  ].map(([native_name, en, ar, len, lar]) => ({ native_name, name: t(en, ar), level: t(len, lar) })),

  gallery_items: [
    ['photo-1648542036561-e1d66a5ae2b1', 'coaching', 'Coach correcting squat technique', 'مدرّب يصحّح تقنية القرفصاء'],
    ['photo-1517836357463-d25dfeac3438', 'strength', 'Barbell strength session', 'حصة قوة بالبار'],
    ['photo-1599058917212-d750089bc07e', 'functional', 'Battle-rope conditioning', 'تكييف بدني بالحبال'],
    ['photo-1461897104016-0b3b00cc81ee', 'athletic', 'Sprint start drills', 'تمارين انطلاق العدو'],
    ['photo-1571019614242-c5c5dee9f50b', 'coaching', 'One-to-one coached push-ups', 'تمارين ضغط بإشراف فردي'],
    ['photo-1601422407692-ec4eeec1d9b3', 'functional', 'Kettlebell functional work', 'تدريب وظيفي بالكيتل بل'],
    ['photo-1601646721773-8a73c6739bcf', 'performance', 'Agility ladder footwork', 'تمارين خفة القدمين على سلم الرشاقة'],
    ['photo-1581009146145-b5ef050c2e1e', 'strength', 'Heavy deadlift setup', 'وضعية الرفعة الميتة'],
    ['photo-1738523686534-7055df5858d6', 'coaching', 'Guided machine training', 'تدريب موجَّه على الأجهزة'],
    ['photo-1562771379-eafdca7a02f8', 'athletic', 'Track-side mobility routine', 'روتين مرونة على المضمار'],
    ['photo-1541534741688-6078c6bfb5c5', 'training', 'Overhead strength training', 'تدريب القوة فوق الرأس'],
    ['photo-1574680096145-d05b474e2155', 'performance', 'Explosive barbell power work', 'تدريب القدرة الانفجارية بالبار'],
  ].map(([id, category, en, ar]) => ({ media_type: 'image', media_url: U(id), video_url: '', category, caption: t(en, ar), alt: t(`${en} (illustrative image)`, `${ar} (صورة توضيحية)`) })),

  social_links: [],
};
