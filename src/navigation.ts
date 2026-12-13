import { getPermalink } from '~/utils/permalinks';
import { ROUTE_PAIRS, type Lang } from '~/i18n/routes';

export function getHeaderData(lang: Lang) {
  if (lang === 'en') {
    return {
      links: [
        { text: 'About', href: getPermalink(ROUTE_PAIRS.about.en) },
        { text: 'Practice Areas', href: getPermalink(ROUTE_PAIRS.practices.en) },
        { text: 'Team', href: getPermalink(ROUTE_PAIRS.team.en) },
        { text: 'Publications', href: getPermalink(ROUTE_PAIRS.publications.en) },
      ],
      actions: [
        {
          text: 'Contact',
          href: getPermalink(ROUTE_PAIRS.contact.en),
          variant: 'primary' as const,
        },
      ],
    };
  }

  return {
    links: [
      { text: 'Hakkımızda', href: getPermalink(ROUTE_PAIRS.about.tr) },
      { text: 'Çalışma Alanları', href: getPermalink(ROUTE_PAIRS.practices.tr) },
      { text: 'Ekibimiz', href: getPermalink(ROUTE_PAIRS.team.tr) },
      { text: 'Yayınlar', href: getPermalink(ROUTE_PAIRS.publications.tr) },
    ],
    actions: [
      {
        text: 'İletişim',
        href: getPermalink(ROUTE_PAIRS.contact.tr),
        variant: 'primary' as const,
      },
    ],
  };
}

export function getFooterData(lang: Lang) {
  if (lang === 'en') {
    return {
      links: [
        {
          title: 'Firm',
          links: [
            { text: 'About Us', href: getPermalink(ROUTE_PAIRS.about.en) },
            { text: 'Team', href: getPermalink(ROUTE_PAIRS.team.en) },
            { text: 'Publications', href: getPermalink(ROUTE_PAIRS.publications.en) },
            { text: 'Contact', href: getPermalink(ROUTE_PAIRS.contact.en) },
          ],
        },
        {
          title: 'Practice Areas',
          links: [
            { text: 'Corporate & Commercial Law', href: `${getPermalink(ROUTE_PAIRS.practices.en)}#corporate` },
            { text: 'Dispute Resolution & Arbitration', href: `${getPermalink(ROUTE_PAIRS.practices.en)}#disputes` },
            { text: 'Contracts & Obligations', href: `${getPermalink(ROUTE_PAIRS.practices.en)}#contracts` },
            { text: 'Data Protection (KVKK / GDPR)', href: `${getPermalink(ROUTE_PAIRS.practices.en)}#data-protection` },
          ],
        },
        {
          title: 'Legal & Compliance',
          links: [
            { text: 'Privacy & KVKK Notice', href: getPermalink(ROUTE_PAIRS.kvkk.en) },
            { text: 'Cookie Policy', href: getPermalink(ROUTE_PAIRS.cookies.en) },
            { text: 'Legal Notice & Imprint', href: getPermalink(ROUTE_PAIRS.legalNotice.en) },
          ],
        },
      ],
      secondaryLinks: [
        { text: 'Privacy & KVKK', href: getPermalink(ROUTE_PAIRS.kvkk.en) },
        { text: 'Cookie Policy', href: getPermalink(ROUTE_PAIRS.cookies.en) },
        { text: 'Legal Notice', href: getPermalink(ROUTE_PAIRS.legalNotice.en) },
      ],
      socialLinks: [
        { ariaLabel: 'LinkedIn', icon: 'tabler:brand-linkedin', href: 'https://www.linkedin.com/' },
      ],
      footNote: `
        © ${new Date().getFullYear()} Karacabey Legal Avukatlık Bürosu. This website is provided strictly for general informational purposes in accordance with the Turkish Bar Association (TBB) Professional Rules and does not constitute legal advice or advertising.
      `,
    };
  }

  return {
    links: [
      {
        title: 'Büromuz',
        links: [
          { text: 'Hakkımızda', href: getPermalink(ROUTE_PAIRS.about.tr) },
          { text: 'Ekibimiz', href: getPermalink(ROUTE_PAIRS.team.tr) },
          { text: 'Hukuki Yayınlar', href: getPermalink(ROUTE_PAIRS.publications.tr) },
          { text: 'İletişim', href: getPermalink(ROUTE_PAIRS.contact.tr) },
        ],
      },
      {
        title: 'Çalışma Alanları',
        links: [
          { text: 'Şirketler ve Ticaret Hukuku', href: `${getPermalink(ROUTE_PAIRS.practices.tr)}#sirketler` },
          { text: 'Uyuşmazlık Çözümü ve Tahkim', href: `${getPermalink(ROUTE_PAIRS.practices.tr)}#uyusmazlik` },
          { text: 'Sözleşmeler Hukuku', href: `${getPermalink(ROUTE_PAIRS.practices.tr)}#sozlesmeler` },
          { text: 'Kişisel Verilerin Korunması (KVKK)', href: `${getPermalink(ROUTE_PAIRS.practices.tr)}#kvkk` },
        ],
      },
      {
        title: 'Yasal Bilgilendirme',
        links: [
          { text: 'KVKK Aydınlatma Metni', href: getPermalink(ROUTE_PAIRS.kvkk.tr) },
          { text: 'Çerez Politikası', href: getPermalink(ROUTE_PAIRS.cookies.tr) },
          { text: 'Yasal Uyarı ve Künye', href: getPermalink(ROUTE_PAIRS.legalNotice.tr) },
        ],
      },
    ],
    secondaryLinks: [
      { text: 'KVKK Aydınlatma', href: getPermalink(ROUTE_PAIRS.kvkk.tr) },
      { text: 'Çerez Politikası', href: getPermalink(ROUTE_PAIRS.cookies.tr) },
      { text: 'Yasal Uyarı', href: getPermalink(ROUTE_PAIRS.legalNotice.tr) },
    ],
    socialLinks: [
      { ariaLabel: 'LinkedIn', icon: 'tabler:brand-linkedin', href: 'https://www.linkedin.com/' },
    ],
    footNote: `
      © ${new Date().getFullYear()} Karacabey Legal Avukatlık Bürosu. Bu internet sitesi 1136 sayılı Avukatlık Kanunu ve TBB Reklam Yasağı Yönetmeliği uyarınca yalnızca genel bilgilendirme amacıyla hazırlanmıştır; hukuki görüş veya reklam niteliği taşımaz.
    `,
  };
}

export const headerData = getHeaderData('tr');
export const footerData = getFooterData('tr');