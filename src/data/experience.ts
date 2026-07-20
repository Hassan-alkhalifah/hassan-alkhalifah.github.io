import type { Localized } from './types';

export interface TimelineEntry {
  id: string;
  kind: 'experience' | 'education';
  title: Localized;
  org: Localized;
  /** Short period/label; acronyms like "COOP" stay as-is in both languages. */
  period: Localized;
  detail: Localized;
}

/**
 * Vertical timeline (Experience & Education). Rendered top-to-bottom in array
 * order. Facts here are taken verbatim from the brief — no invented dates,
 * metrics, or grades.
 */
export const TIMELINE: TimelineEntry[] = [
  {
    id: 'toolhive',
    kind: 'experience',
    title: {
      en: 'Full-Stack Developer & Maintainer',
      ar: 'مطوّر ويب متكامل والمسؤول عن الصيانة',
    },
    org: { en: 'ToolHive', ar: 'ToolHive' },
    period: { en: '1.5 years · ongoing', ar: 'سنة ونصف · مستمر' },
    detail: {
      en: 'Building and maintaining ToolHive — a B2B industrial-equipment marketplace for the Saudi oil & gas sector — in production for over a year and a half.',
      ar: 'بناء وصيانة ToolHive — منصّة B2B للمعدّات الصناعية لقطاع النفط والغاز في السعودية — في بيئة الإنتاج منذ أكثر من سنة ونصف.',
    },
  },
  {
    id: 'coop-jtc',
    kind: 'experience',
    title: {
      en: 'Cooperative Training (COOP) — IT',
      ar: 'التدريب التعاوني (COOP) — تقنية المعلومات',
    },
    org: { en: 'JTC Logistics', ar: 'JTC Logistics' },
    period: { en: 'COOP', ar: 'COOP' },
    detail: {
      en: 'Built two internal web applications: a workshop reports system and an invoice tracking system.',
      ar: 'بنيت تطبيقَي ويب داخليَّين: نظام تقارير الورشة، ونظام تتبّع الفواتير.',
    },
  },
  {
    id: 'bsc-cs',
    kind: 'education',
    title: { en: 'BSc in Computer Science', ar: 'بكالوريوس علوم الحاسب' },
    org: { en: 'King Faisal University', ar: 'جامعة الملك فيصل' },
    period: { en: '2026', ar: '2026' },
    detail: {
      en: "Bachelor's degree in Computer Science.",
      ar: 'درجة البكالوريوس في علوم الحاسب.',
    },
  },
];

/** Certification issuers — shown as compact badge chips. */
export const CERTIFICATIONS: string[] = ['Huawei', 'Cisco', 'Tuwaiq Academy'];

export interface LanguageSkill {
  name: Localized;
  level: Localized;
}

export const LANGUAGES: LanguageSkill[] = [
  {
    name: { en: 'Arabic', ar: 'العربية' },
    level: { en: 'Native', ar: 'اللغة الأم' },
  },
  {
    name: { en: 'English', ar: 'الإنجليزية' },
    level: { en: 'Advanced — STEP 70', ar: 'متقدّم — STEP 70' },
  },
];
