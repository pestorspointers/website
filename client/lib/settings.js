import { fetchSettings } from './publicData';

/**
 * Site-wide config the admin edits under Admin → Site Settings. Defaults keep
 * the site rendering correctly on a brand-new database, or if the API is down.
 */

const DONATE_LINK = { label: 'Donate', href: '/donate' };

const DEFAULTS = {
  brand: {
    siteName: "Pestor's Pointers",
    tagline: '',
    logoUrl: '',
    footerLogoUrl: '',
    contactEmail: '',
    accentColor: '#f53100',
    navyColor: '#100566',
    darkColor: '#161E2A',
  },
  nav: {
    links: [
      { label: 'Home', href: '/' },
      { label: 'Courses', href: '/courses' },
      { label: 'Blog', href: '/blog' },
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  footer: {
    tagline: '',
    links: [],
    socials: [],
    legalLinks: [],
    copyright: '',
  },
};

export async function getSettings() {
  const settings = await fetchSettings();

  const nav = { ...DEFAULTS.nav, ...(settings.nav ?? {}) };
  // The Donate tab always closes the menu, even though the saved menu predates it.
  if (!nav.links?.some((link) => link.href === DONATE_LINK.href)) {
    nav.links = [...(nav.links ?? []), DONATE_LINK];
  }

  return {
    brand: { ...DEFAULTS.brand, ...(settings.brand ?? {}) },
    nav,
    footer: { ...DEFAULTS.footer, ...(settings.footer ?? {}) },
  };
}
