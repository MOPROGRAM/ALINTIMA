
import { TranslationStrings } from './types';

export const TRANSLATIONS: Record<'ar' | 'en', TranslationStrings> = {
  ar: {
    nav: {
      home: 'الرئيسية',
      services: 'الخدمات',
      about: 'عن الشركة',
      contact: 'طلب تسعير',
    },
    hero: {
      title: 'الانتماء للسلامة.. الحل المتكامل لحماية منشآتكم',
      subtitle: 'نحن في شركة الانتماء للسلامة نقدم حلولاً هندسية متكاملة في توريد وتركيب وصيانة أنظمة الإنذار وإطفاء الحريق، معتمدون رسمياً من المديرية العامة للدفاع المدني بالمملكة العربية السعودية.',
      cta: 'اطلب عرض سعر الآن',
    },
    services: {
      title: 'حلولنا الهندسية المتخصصة',
      items: [
        {
          id: 1,
          title: 'أنظمة إنذار الحريق',
          description: 'تركيب أنظمة الإنذار المعنونة والعادية (Addressable & Conventional) من كبرى الماركات العالمية مثل Honeywell وNotifier.',
          icon: 'ShieldAlert',
        },
        {
          id: 2,
          title: 'أنظمة الرش المائي',
          description: 'تصميم وتنفيذ شبكات الرش الآلي (Sprinklers) ومضخات الحريق وفق معايير NFPA العالمية.',
          icon: 'FlameKindling',
        },
        {
          id: 3,
          title: 'أنظمة الإطفاء بالغاز',
          description: 'حماية غرف السيرفرات والمختبرات باستخدام أنظمة FM200 وCO2 الصديقة للبيئة والفعالة جداً.',
          icon: 'Cylinder',
        },
        {
          id: 4,
          title: 'صيانة الأنظمة وتجديد التصاريح',
          description: 'عقود صيانة دورية معتمدة لإصدار وتجديد شهادات الدفاع المدني عبر بوابة سلامة الإلكترونية.',
          icon: 'Zap',
        },
      ],
    },
    about: {
      title: 'لماذا شركة الانتماء للسلامة؟',
      description: 'منذ تأسيسنا في الرياض، وضعت شركة الانتماء للسلامة معايير صارمة للجودة والأمان. نحن لا نكتفي بتركيب الأجهزة، بل نصمم منظومات أمان متكاملة تحمي الأرواح قبل الممتلكات، ونفتخر بخدمة كبرى المنشآت الحكومية والخاصة في المملكة.',
      experience: 'أكثر من 15 عاماً من الخبرة التقنية في السوق السعودي.',
    },
    contact: {
      title: 'ابدأ تأمين منشأتك اليوم',
      name: 'اسم المنشأة / العميل',
      email: 'البريد الإلكتروني الرسمي',
      message: 'وصف المشروع أو نوع الخدمة المطلوبة',
      send: 'إرسال الطلب',
      phone: 'الرقم الموحد: 920000000',
      address: 'المقر الرئيسي: الرياض، حي الصحافة، طريق الملك فهد',
    },
    footer: {
      rights: 'جميع الحقوق محفوظة لشركة الانتماء للسلامة © 2024 - معتمدون من الدفاع المدني',
    },
  },
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      about: 'About Us',
      contact: 'Get a Quote',
    },
    hero: {
      title: 'Al Intimaa Safety.. Your Shield Against Fire Hazards',
      subtitle: 'Providing professional engineering solutions in the supply, installation, and maintenance of fire alarm and firefighting systems. Fully certified by the Saudi Civil Defense.',
      cta: 'Request a Quote',
    },
    services: {
      title: 'Our Engineering Solutions',
      items: [
        {
          id: 1,
          title: 'Fire Alarm Systems',
          description: 'Installation of Addressable & Conventional alarm systems from leading brands like Honeywell and Notifier.',
          icon: 'ShieldAlert',
        },
        {
          id: 2,
          title: 'Water Sprinkler Systems',
          description: 'Design and execution of automatic sprinkler networks and fire pumps according to NFPA standards.',
          icon: 'FlameKindling',
        },
        {
          id: 3,
          title: 'Gas Suppression Systems',
          description: 'Protecting server rooms and laboratories using eco-friendly and effective FM200 & CO2 systems.',
          icon: 'Cylinder',
        },
        {
          id: 4,
          title: 'Maintenance & Licensing',
          description: 'Certified periodic maintenance contracts to issue and renew Civil Defense certificates via Salama portal.',
          icon: 'Zap',
        },
      ],
    },
    about: {
      title: 'Why Al Intimaa Safety?',
      description: 'Since our establishment in Riyadh, Al Intimaa Safety has set strict standards for quality and security. We don’t just install equipment; we design integrated safety systems that protect lives first, serving major government and private entities across the Kingdom.',
      experience: 'Over 15 years of technical expertise in the Saudi market.',
    },
    contact: {
      title: 'Secure Your Facility Today',
      name: 'Entity / Client Name',
      email: 'Official Email',
      message: 'Project description or service required',
      send: 'Submit Request',
      phone: 'Toll Free: 920000000',
      address: 'Headquarters: Riyadh, Al Sahafah Dist, King Fahd Rd',
    },
    footer: {
      rights: 'All rights reserved to Al Intimaa Safety © 2024 - Civil Defense Certified',
    },
  },
};

export const PARTNERS = [
  'Honeywell', 'Edwards', 'Simplex', 'Notifier', 'Siemens', 'Tyco', 'Grundfos', 'Potter'
];

export const TESTIMONIALS = [
  {
    name: { ar: 'م. فهد السبيعي', en: 'Eng. Fahad Al-Subaie' },
    role: { ar: 'مدير قطاع المشاريع', en: 'Project Sector Manager' },
    text: { ar: 'الاحترافية في التعامل والالتزام بمعايير الدفاع المدني كانت العامل الأهم في نجاح تعاوننا مع الانتماء للسلامة.', en: 'Professionalism and commitment to Civil Defense standards were the key factors in our successful collaboration with Al Intimaa Safety.' }
  },
  {
    name: { ar: 'أ. ناصر الحربي', en: 'Mr. Nasser Al-Harbi' },
    role: { ar: 'مدير الصيانة ببرج تجاري', en: 'Maintenance Manager at Commercial Tower' },
    text: { ar: 'سرعة الاستجابة في عقود الصيانة وتوفير قطع الغيار الأصلية جعلهم شريكنا الدائم.', en: 'Quick response in maintenance contracts and providing original spare parts made them our permanent partner.' }
  }
];
