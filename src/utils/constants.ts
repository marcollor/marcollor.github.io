/**
 * Site-wide constants.
 *
 * ✏️  Edit these to personalize your portfolio.
 *     These are used by the Navbar, Footer, SEO meta tags, etc.
 */

export const SITE_TITLE = 'marcollor';
export const SITE_DESCRIPTION =
  'Mathematics and Computer Engineering student at UAM. Interested in software systems, numerical computing, and machine learning.';

/** Navigation links shown in the Navbar */
export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
] as const;

/** Available themes — must match filenames in src/styles/themes/ */
export const THEMES = [
  { id: 'classic', label: 'Classic' },
  { id: 'tinta', label: 'Tinta' },
  { id: 'bruma', label: 'Bruma' },
  { id: 'noche', label: 'Noche' },
  { id: 'enfoque', label: 'Enfoque' },
] as const;

export const DEFAULT_THEME = 'classic';

/** OG Image fallback */
export const OG_IMAGE: string | undefined = undefined;
