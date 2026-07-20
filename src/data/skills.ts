import type { Localized } from './types';

/** Icon keys map to lucide-react components in the Skills component's icon map. */
export type SkillIcon = 'Server' | 'Code2' | 'BrainCircuit' | 'Terminal' | 'Smartphone';

export interface SkillCategory {
  id: string;
  label: Localized;
  icon: SkillIcon;
  /** Individual skills — tool/framework names kept in Latin script in both languages. */
  skills: string[];
}

/**
 * Single source of truth for the Skills section. Category labels are localized;
 * the skill chips themselves stay in Latin (as brand/technical terms), which is
 * the convention on bilingual tech CVs.
 */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'backend',
    label: { en: 'Backend', ar: 'الواجهة الخلفية' },
    icon: 'Server',
    skills: ['Laravel', 'PHP', 'Python', 'REST APIs', 'MySQL'],
  },
  {
    id: 'frontend',
    label: { en: 'Frontend', ar: 'الواجهة الأمامية' },
    icon: 'Code2',
    skills: ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Blade'],
  },
  {
    id: 'ai-ml',
    label: { en: 'AI / ML', ar: 'الذكاء الاصطناعي / تعلّم الآلة' },
    icon: 'BrainCircuit',
    skills: ['CNN', 'YOLO', 'Model Training', 'Dataset Preparation', 'Computer Vision', 'AI Integration'],
  },
  {
    id: 'devops',
    label: { en: 'DevOps & Tools', ar: 'DevOps والأدوات' },
    icon: 'Terminal',
    skills: ['Linux', 'Docker', 'Git', 'CI/CD', 'Shared-Hosting Deployment'],
  },
  {
    id: 'mobile',
    label: { en: 'Mobile', ar: 'تطبيقات الجوال' },
    icon: 'Smartphone',
    skills: ['Mobile App Development', 'Push / Alarm Integration'],
  },
];
