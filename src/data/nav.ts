/** Section ids used for anchors, nav highlighting, and active-section tracking. */
export const SECTION_IDS = ['about', 'skills', 'projects', 'experience', 'contact'] as const;

export interface NavItem {
  id: string;
  /** i18n key for the label. */
  key: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', key: 'nav.about' },
  { id: 'skills', key: 'nav.skills' },
  { id: 'projects', key: 'nav.projects' },
  { id: 'experience', key: 'nav.experience' },
  { id: 'contact', key: 'nav.contact' },
];
