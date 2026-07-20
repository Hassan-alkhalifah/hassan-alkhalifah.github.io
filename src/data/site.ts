/**
 * Identity + contact constants — the single place to edit names, links, and
 * asset paths. Asset URLs use import.meta.env.BASE_URL so they keep working if
 * you ever change vite.config `base` (e.g. moving to a project site).
 */
const BASE = import.meta.env.BASE_URL;

export const SITE = {
  name: 'Hassan Alkhalifah',
  nameAr: 'حسن الخليفة',
  initials: 'HA',
  title: 'Full-Stack Developer & Software Engineer',

  email: 'hsn.alkhalifah@gmail.com',
  linkedin: 'https://www.linkedin.com/in/hassan-alkhalifah',
  // Derived from the GitHub Pages user-site domain (hassan-alkhalifah.github.io).
  // If your GitHub username differs, update this and the JSON-LD in index.html.
  github: 'https://github.com/hassan-alkhalifah',

  location: {
    en: 'Al Khobar / Dammam, Eastern Province, Saudi Arabia',
    ar: 'الخبر / الدمام، المنطقة الشرقية، المملكة العربية السعودية',
  },

  url: 'https://hassan-alkhalifah.github.io',

  // Replace public/Hassan-Alkhalifah-CV.pdf with the real CV (see README).
  cvPath: `${BASE}Hassan-Alkhalifah-CV.pdf`,
  ogImage: `${BASE}og-image.png`,
} as const;
