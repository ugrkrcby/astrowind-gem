export type Lang = 'tr' | 'en';

export interface RoutePair {
  tr: string;
  en: string;
}

export const ROUTE_PAIRS: Record<string, RoutePair> = {
  home: { tr: '/', en: '/en' },
  about: { tr: '/hakkimizda', en: '/en/about' },
  practices: { tr: '/calisma-alanlari', en: '/en/practice-areas' },
  team: { tr: '/ekibimiz', en: '/en/team' },
  publications: { tr: '/yayinlar', en: '/en/publications' },
  contact: { tr: '/iletisim', en: '/en/contact' },
  kvkk: { tr: '/kvkk', en: '/en/privacy-kvkk' },
  cookies: { tr: '/cerez-politikasi', en: '/en/cookie-policy' },
  legalNotice: { tr: '/yasal-uyari', en: '/en/legal-notice' },
};

export function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '');
}

export function getLangFromUrl(url: URL): Lang {
  const path = normalizePath(url.pathname);
  return path === '/en' || path.startsWith('/en/') ? 'en' : 'tr';
}

export function getOtherLang(lang: Lang): Lang {
  return lang === 'tr' ? 'en' : 'tr';
}

export function getAlternatePath(pathname: string, targetLang: Lang): string {
  const clean = normalizePath(pathname);

  for (const pair of Object.values(ROUTE_PAIRS)) {
    if (pair.tr === clean || pair.en === clean) {
      return pair[targetLang];
    }
  }

  // Sayfalanmış yayın listesi alt rotaları (/yayinlar/2 <-> /en/publications)
  if (clean.startsWith('/yayinlar')) {
    return targetLang === 'en' ? ROUTE_PAIRS.publications.en : ROUTE_PAIRS.publications.tr;
  }
  if (clean.startsWith('/en/publications')) {
    return targetLang === 'tr' ? ROUTE_PAIRS.publications.tr : ROUTE_PAIRS.publications.en;
  }

  return targetLang === 'en' ? '/en' : '/';
}