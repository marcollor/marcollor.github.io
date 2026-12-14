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

export const DEFAULT_THEME = 'enfoque';

/** OG Image fallback */
export const OG_IMAGE: string | undefined = undefined;
