import type { CategorySlug } from '@/lib/categories';
import type { YearRange } from '@/lib/timeline';
import type { Market } from '@/data/devices';

export const LOCALES = ['en', 'pl'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export function isLocale(value: string): value is Locale {
  return LOCALES.some((locale) => locale === value);
}

/** Plural forms: English has [one, other]; Polish has [one, few, many]. */
type PluralForms =
  readonly [string, string] | readonly [string, string, string];

interface Dictionary {
  languageName: string;
  siteTitle: string;
  /** Meta description; `years` are the first and last years in the dataset. */
  siteDescription: (years: YearRange) => string;
  title: string;
  lede: (firstYear: number) => string;
  devices: PluralForms;
  launchDays: PluralForms;
  years: PluralForms;
  categoriesLabel: string;
  all: string;
  categories: Record<CategorySlug, string>;
  jumpToYear: string;
  pressRelease: string;
  /** Accessible name of the source link on a device card; `host` is the site. */
  sourceLink: (name: string, host: string) => string;
  /** Shown next to a month-only date (YYYY-MM). */
  dayUnknown: string;
  /** Heading of the markets a device was sold in. */
  marketsLabel: string;
  markets: Record<Market, string>;
  empty: string;
  /** Label before the date of the last data update. */
  updatedLabel: string;
  /** Heading of the section with unannounced, rumored devices. */
  rumorsTitle: string;
  rumors: PluralForms;
  /** Short tag on every rumor card, next to the category. */
  rumorTag: string;
  /** Disclaimer of the rumors section; `date` is the formatted "as of" date. */
  rumorsIntro: (date: string) => string;
  sources: string;
  /** "First half of 2027" and the like, for rumor windows without a month. */
  halfYear: (half: 1 | 2, year: number) => string;
  /** Heading of the product-line index at the bottom of the page. */
  linesTitle: string;
  lines: PluralForms;
  linesIntro: string;
  models: PluralForms;
  /** Compact count of rumored models in the product-line index. */
  rumorsShort: PluralForms;
  footer: string;
  disclaimer: string;
  themeLabel: string;
  themeSystem: string;
  themeLight: string;
  themeDark: string;
  languageLabel: string;
  notFoundTitle: string;
  notFoundBody: string;
  notFoundLink: string;
  /** Open Graph locale tag, e.g. "en_GB". */
  ogLocale: string;
  /** Alt text of the share image at `/og-image-<locale>.png`, which shows `years`. */
  ogImageAlt: (years: YearRange) => string;
}

export const UI: Record<Locale, Dictionary> = {
  en: {
    languageName: 'English',
    siteTitle: 'Samsung Phones Timeline',
    siteDescription: ({ first, last }) =>
      `Every smartphone Samsung announced for Europe or the US from ${first} to ${last}, grouped by announcement day.`,
    title: 'Samsung Phones Timeline',
    lede: (firstYear) =>
      `Every smartphone Samsung announced for Europe or the US since ${firstYear}, grouped by the day it was announced. Launch events like Galaxy Unpacked name the days that had one.`,
    devices: ['phone', 'phones'],
    launchDays: ['launch day', 'launch days'],
    years: ['year', 'years'],
    categoriesLabel: 'Phone series',
    all: 'All',
    categories: {
      'galaxy-s': 'Galaxy S',
      'galaxy-note': 'Galaxy Note',
      'galaxy-z': 'Galaxy Z',
      'galaxy-a': 'Galaxy A',
      'galaxy-m': 'Galaxy M',
      'galaxy-j': 'Galaxy J',
      'galaxy-xcover': 'Galaxy XCover',
      'galaxy-other': 'Other Galaxy',
      other: 'Wave, Omnia & more',
    },
    jumpToYear: 'Jump to year',
    pressRelease: 'Announcement',
    sourceLink: (name, host) => `${name} on ${host}`,
    dayUnknown: 'day unknown',
    marketsLabel: 'Sold in',
    markets: { eu: 'Europe', us: 'US' },
    empty: 'Nothing in this category yet. Pick another category above.',
    updatedLabel: 'Last updated',
    rumorsTitle: 'Rumors',
    rumors: ['rumored phone', 'rumored phones'],
    rumorTag: 'Rumor',
    rumorsIntro: (date) =>
      `Not announced by Samsung. Phones the press expects next, based on reports from Korean media, leakers and analysts, as of ${date}. They stay out of the counts above.`,
    sources: 'Sources',
    halfYear: (half, year) =>
      half === 1 ? `First half of ${year}` : `Second half of ${year}`,
    linesTitle: 'Product lines',
    lines: ['product line', 'product lines'],
    linesIntro:
      'Every product line on this page: lines with nothing announced yet first, then by latest announcement. Open a line to see its models; rumored ones are tagged.',
    models: ['model', 'models'],
    rumorsShort: ['rumor', 'rumors'],
    footer:
      'Announcement dates follow Samsung Newsroom, with GSMArena and Wikipedia for older models. Phones announced on the same day are listed together; a filled marker means a launch event, a hollow one a press release or a quiet listing.',
    disclaimer:
      'An independent, unofficial project, not affiliated with or endorsed by Samsung Electronics. Samsung, Galaxy and the product names are trademarks of Samsung Electronics Co., Ltd.',
    themeLabel: 'Theme',
    themeSystem: 'System',
    themeLight: 'Light',
    themeDark: 'Dark',
    languageLabel: 'Language',
    notFoundTitle: 'Page not found',
    notFoundBody: 'There is nothing at this address.',
    notFoundLink: 'Back to the timeline',
    ogLocale: 'en_US',
    ogImageAlt: ({ first, last }) =>
      `Samsung Phones Timeline, ${first}-${last}. Every smartphone Samsung announced for Europe or the US in those years, grouped by the day it was announced.`,
  },
  pl: {
    languageName: 'Polski',
    siteTitle: 'Kalendarium Smartfonów Samsunga',
    siteDescription: ({ first, last }) =>
      `Każdy smartfon zapowiedziany przez Samsunga na rynek europejski lub amerykański w latach ${first}-${last}, pogrupowany według dnia zapowiedzi.`,
    title: 'Kalendarium Smartfonów Samsunga',
    lede: (firstYear) =>
      `Każdy smartfon zapowiedziany przez Samsunga na rynek europejski lub amerykański od ${firstYear} roku, pogrupowany według dnia zapowiedzi. Dni z wydarzeniem, np. Galaxy Unpacked, noszą jego nazwę.`,
    devices: ['smartfon', 'smartfony', 'smartfonów'],
    launchDays: ['dzień premier', 'dni premier', 'dni premier'],
    years: ['rok', 'lata', 'lat'],
    categoriesLabel: 'Serie telefonów',
    all: 'Wszystkie',
    categories: {
      'galaxy-s': 'Galaxy S',
      'galaxy-note': 'Galaxy Note',
      'galaxy-z': 'Galaxy Z',
      'galaxy-a': 'Galaxy A',
      'galaxy-m': 'Galaxy M',
      'galaxy-j': 'Galaxy J',
      'galaxy-xcover': 'Galaxy XCover',
      'galaxy-other': 'Inne Galaxy',
      other: 'Wave, Omnia i inne',
    },
    jumpToYear: 'Przejdź do roku',
    pressRelease: 'Zapowiedź',
    sourceLink: (name, host) => `${name} w serwisie ${host}`,
    dayUnknown: 'dzień nieznany',
    marketsLabel: 'Sprzedawany w',
    markets: { eu: 'Europa', us: 'USA' },
    empty:
      'W tej kategorii nie ma jeszcze nic. Wybierz inną kategorię powyżej.',
    updatedLabel: 'Ostatnia aktualizacja',
    rumorsTitle: 'Plotki',
    rumors: [
      'plotkowany telefon',
      'plotkowane telefony',
      'plotkowanych telefonów',
    ],
    rumorTag: 'Plotka',
    rumorsIntro: (date) =>
      `Niezapowiedziane przez Samsunga. Telefony, których spodziewa się prasa według doniesień koreańskich mediów, informatorów i analityków, stan na ${date}. Nie wliczają się do liczb powyżej.`,
    sources: 'Źródła',
    halfYear: (half, year) =>
      half === 1 ? `Pierwsza połowa ${year}` : `Druga połowa ${year}`,
    linesTitle: 'Linie produktów',
    lines: ['linia produktów', 'linie produktów', 'linii produktów'],
    linesIntro:
      'Wszystkie linie produktów z tej strony: najpierw te bez żadnej zapowiedzi, potem od tej z najnowszą zapowiedzią. Rozwiń linię, żeby zobaczyć jej modele; plotki są oznaczone.',
    models: ['model', 'modele', 'modeli'],
    rumorsShort: ['plotka', 'plotki', 'plotek'],
    footer:
      'Daty zapowiedzi pochodzą z Samsung Newsroom, a dla starszych modeli z GSMArena i Wikipedii. Telefony zapowiedziane tego samego dnia są zebrane razem; pełny znacznik oznacza wydarzenie premierowe, pusty komunikat prasowy albo ciche wprowadzenie do oferty.',
    disclaimer:
      'Niezależny, nieoficjalny projekt, niezwiązany z Samsung Electronics i niezatwierdzony przez tę firmę. Samsung, Galaxy i nazwy produktów są znakami towarowymi Samsung Electronics Co., Ltd.',
    themeLabel: 'Motyw',
    themeSystem: 'Systemowy',
    themeLight: 'Jasny',
    themeDark: 'Ciemny',
    languageLabel: 'Język',
    notFoundTitle: 'Nie ma takiej strony',
    notFoundBody: 'Pod tym adresem nic nie ma.',
    notFoundLink: 'Wróć do osi czasu',
    ogLocale: 'pl_PL',
    ogImageAlt: ({ first, last }) =>
      `Kalendarium Smartfonów Samsunga, ${first}-${last}. Każdy smartfon zapowiedziany przez Samsunga na rynek europejski lub amerykański w tych latach, pogrupowany według dnia zapowiedzi.`,
  },
};

/** Picks the plural form for `count` in the given locale. */
export function plural(
  locale: Locale,
  count: number,
  forms: PluralForms,
): string {
  if (locale === 'pl' && forms.length === 3) {
    const [one, few, many] = forms;
    if (count === 1) return one;
    const mod10 = count % 10;
    const mod100 = count % 100;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
    return many;
  }
  return count === 1 ? forms[0] : forms[1];
}

/** Path of the same page in another locale; the default locale has no prefix. */
export function localePath(locale: Locale, path: string): string {
  const clean = path === '/' ? '' : path;
  if (locale === DEFAULT_LOCALE) return clean || '/';
  return `/${locale}${clean}`;
}

/** Locale-independent path of a URL pathname, e.g. "/pl/mac" -> "/mac". */
export function stripLocale(pathname: string): string {
  for (const locale of LOCALES) {
    if (locale === DEFAULT_LOCALE) continue;
    const prefix = `/${locale}`;
    if (pathname === prefix) return '/';
    if (pathname.startsWith(`${prefix}/`)) return pathname.slice(prefix.length);
  }
  return pathname || '/';
}
