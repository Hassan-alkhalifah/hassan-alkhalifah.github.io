import type { Localized } from './types';

const BASE = import.meta.env.BASE_URL;

export interface Project {
  slug: string;
  /** Flagship project — rendered as the full-width hero card. */
  featured: boolean;
  /** Brand name — stays in Latin script in both languages. */
  title: string;
  pitch: Localized;
  role: Localized;
  /** Tech chips — framework/tool names stay Latin in both languages. */
  tech: string[];
  /** Public live URL, if any. */
  live?: string;
  /** Public source repo, if any. When absent, a disabled "Code on request" chip shows. */
  repo?: string;
  /**
   * Optional screenshots/photos (files in public/projects). Empty/undefined →
   * the animated gradient placeholder (never a broken image). More than one →
   * an auto-advancing slider.
   */
  images?: string[];
  /**
   * How images fill the card: 'cover' (fill + crop) suits screenshots/photos;
   * 'contain' (fit, centered on a backdrop) suits logos and app icons.
   */
  imageFit?: 'cover' | 'contain';
}

/**
 * Single source of truth for the Projects section. To add a project, append one
 * object here — the featured card and the grid both read from this array. Drop a
 * matching image at public/projects/<slug>.webp and it is used automatically;
 * otherwise an animated gradient placeholder renders (no broken images).
 */
export const PROJECTS: Project[] = [
  {
    slug: 'toolhive',
    featured: true,
    title: 'ToolHive',
    pitch: {
      en: 'A full B2B industrial-equipment marketplace for the Saudi oil & gas sector — an eBay-scale platform with seller dashboards, RFQs, quotes, messaging, and analytics.',
      ar: 'منصّة B2B متكاملة لتجارة المعدّات الصناعية لقطاع النفط والغاز في السعودية — بحجم eBay، تضمّ لوحات تحكّم للبائعين، وطلبات عروض الأسعار (RFQs)، والعروض، والمراسلة، والتحليلات.',
    },
    role: {
      en: 'Sole developer — architecture, backend, frontend, and deployment.',
      ar: 'المطوّر الوحيد — التصميم المعماري، والواجهة الخلفية، والواجهة الأمامية، والنشر.',
    },
    tech: ['Laravel 12', 'MySQL', 'Blade', 'Tailwind', 'JavaScript'],
    live: 'https://toolhive.com',
    images: [`${BASE}projects/toolhive.png`],
    imageFit: 'contain',
  },
  {
    slug: 'drowning-detection',
    featured: false,
    title: 'Drowning Detection System',
    pitch: {
      en: 'Real-time AI safety system that detects drowning incidents from live video and triggers a mobile alarm.',
      ar: 'نظام سلامة ذكي يعمل في الزمن الحقيقي، يكتشف حوادث الغرق من بثّ الفيديو المباشر ويُطلق إنذارًا على الجوال.',
    },
    role: {
      en: 'Trained the YOLO detection model, built the UI, and implemented the mobile alarm integration.',
      ar: 'درّبت نموذج الكشف YOLO، وبنيت واجهة المستخدم، ونفّذت تكامل الإنذار على الجوال.',
    },
    tech: ['Python', 'YOLO', 'OpenCV', 'Computer Vision', 'Mobile Alerts'],
    images: [`${BASE}projects/drowning-detection-1.jpeg`, `${BASE}projects/drowning-detection-2.jpeg`],
    imageFit: 'cover',
  },
  {
    slug: 'skin-lesion-detection',
    featured: false,
    title: 'Skin Lesion Detection',
    pitch: {
      en: 'A web application that classifies skin lesions from uploaded images using a custom-trained CNN.',
      ar: 'تطبيق ويب يصنّف الآفات الجلدية من الصور المرفوعة باستخدام شبكة CNN مُدرَّبة خصيصًا.',
    },
    role: {
      en: 'Sourced and prepared the dataset, designed and trained the CNN, and built the web application.',
      ar: 'جمعت البيانات وهيّأتها، وصمّمت شبكة الـ CNN ودرّبتها، وبنيت تطبيق الويب.',
    },
    tech: ['Python', 'TensorFlow/Keras', 'CNN', 'Web App'],
    images: [`${BASE}projects/skin-lesion-detection.jpeg`],
    imageFit: 'cover',
  },
  {
    slug: 'diabetes-early-detection',
    featured: false,
    title: 'Diabetes Early-Detection App',
    pitch: {
      en: 'A screening application that estimates early-stage diabetes risk from a guided questionnaire scored by a trained model.',
      ar: 'تطبيق فحص يقدّر خطر الإصابة بالسكري المبكّر من خلال استبيان موجَّه يُقيّمه نموذج مُدرَّب.',
    },
    role: {
      en: 'Dataset preparation, model training, and application build.',
      ar: 'تهيئة البيانات، وتدريب النموذج، وبناء التطبيق.',
    },
    tech: ['Python', 'Machine Learning', 'Data Preprocessing'],
  },
  {
    slug: 'walletvault',
    featured: false,
    title: 'WalletVault',
    pitch: {
      en: 'A personal-finance mobile app for tracking spending, income, loans, and invoices.',
      ar: 'تطبيق جوال للماليّة الشخصية لتتبّع المصروفات والدخل والقروض والفواتير.',
    },
    role: {
      en: 'Full design and build.',
      ar: 'التصميم والبناء بالكامل.',
    },
    tech: ['Mobile Development', 'Local Database', 'Finance Logic'],
    images: [`${BASE}projects/walletvault.jpeg`],
    imageFit: 'contain',
  },
];
