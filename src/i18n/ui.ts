import type { Lang } from './routes';

export const UI_TEXT = {
  tr: {
    siteName: 'Karacabey Legal',
    firmTitle: 'Karacabey Legal Avukatlık Bürosu',
    switchLabel: 'EN',
    switchAria: 'Switch language to English',
    navAria: 'Ana menü',
    home: 'Ana Sayfa',
    publicationsTitle: 'Hukuki Yayınlar ve Bilgi Notları',
    publicationsSubtitle:
      'Güncel mevzuat gelişmeleri, yargı kararları ve uygulamaya ilişkin genel bilgilendirme metinleri.',
    backToPublications: 'Tüm Yayınlara Dön',
    prevPage: 'Önceki Sayfa',
    nextPage: 'Sonraki Sayfa',
    categoryPrefix: 'Kategori:',
    tagPrefix: 'Konu:',
    notFoundTitle: 'Sayfa Bulunamadı',
    notFoundDesc: 'Aradığınız sayfa kaldırılmış, taşınmış veya adresi değiştirilmiş olabilir.',
    backHome: 'Ana Sayfaya Dön',
  },
  en: {
    siteName: 'Karacabey Legal',
    firmTitle: 'Karacabey Legal Law Office',
    switchLabel: 'TR',
    switchAria: 'Dili Türkçe olarak değiştir',
    navAria: 'Main navigation',
    home: 'Home',
    publicationsTitle: 'Legal Publications & Briefings',
    publicationsSubtitle:
      'General legal updates, legislative notes, and commentary on Turkish and cross-border practice.',
    backToPublications: 'Back to Publications',
    prevPage: 'Previous Page',
    nextPage: 'Next Page',
    categoryPrefix: 'Category:',
    tagPrefix: 'Topic:',
    notFoundTitle: 'Page Not Found',
    notFoundDesc: 'The page you are looking for may have been moved, renamed, or is no longer available.',
    backHome: 'Return to Home',
  },
} as const;

export function getUiText(lang: Lang) {
  return UI_TEXT[lang];
}