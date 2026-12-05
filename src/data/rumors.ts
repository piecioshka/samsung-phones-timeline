import type { LocalizedText } from './devices';
import type { CategorySlug } from '@/lib/categories';
import type { ProductLine } from '@/lib/lines';
import type { ThumbnailKey } from '@/lib/thumbnails';

export interface Rumor {
  /** Stable slug; becomes the device id once Samsung announces the phone. */
  id: string;
  /** Rumored name; a working name when the press has not settled on one. */
  name: string;
  category: CategorySlug;
  /** Product line from `src/lib/lines.ts`; the index at the bottom of the page lists the rumor under it. */
  line: ProductLine;
  /** Pictogram key from `src/lib/thumbnails.ts`. */
  thumbnail: ThumbnailKey;
  /**
   * Expected announcement window: a month (`2026-10`), a half-year
   * (`2027-H1`) or a year (`2028`). See `src/lib/rumors.ts`.
   */
  expectedAt: string;
  /** What the reports expect the device to bring, per locale. */
  summary: LocalizedText;
  /** Outlets or analysts behind the rumor, most cited first. */
  sources: string[];
}

// Unannounced phones the press expects next, as of `DATA_UPDATED_AT` in
// `meta.ts`. Nothing here is confirmed by Samsung; the summaries report what
// the named sources claim. When Samsung announces a phone, move it to
// `devices.ts` (same id) and delete it here. Rumors whose window has passed
// are removed, not kept as misses.
//
// Scope: smartphones for Europe or the US only, with a named source and an
// expected window within about two years. Ordered furthest window first, like
// the page: time runs backwards down the page, so the soonest rumors sit
// right above the latest announcements.
export const rumors: Rumor[] = [
  {
    id: 'galaxy-z-slide',
    name: 'Galaxy Z Slide (rollable)',
    category: 'galaxy-z',
    line: 'Galaxy Z Slide',
    thumbnail: 'punch-hole',
    expectedAt: '2028-H1',
    summary: {
      en: 'Money Today reports Samsung targets H1 2028 for its first rollable phone with a Samsung Display panel; GalaxyClub ties it to codename Z9.',
      pl: 'Money Today podaje, że Samsung celuje w pierwszą połowę 2028 roku z pierwszym zwijanym telefonem z panelem Samsung Display; GalaxyClub łączy go z kodem Z9.',
    },
    sources: [
      'Money Today',
      'SamMobile',
      'GalaxyClub',
      'TheGalox (X)',
      'Android Authority',
    ],
  },
  {
    id: 'galaxy-s27-edge',
    name: 'Galaxy S27 Edge',
    category: 'galaxy-s',
    line: 'Galaxy S Edge',
    thumbnail: 'edge',
    expectedAt: '2027',
    summary: {
      en: 'Tipster @kro_roe claims an ultra-thin Edge returns with a 4,300mAh battery; leakers disagree on the screen (5.8 vs 6.8 in) and thickness.',
      pl: 'Informator @kro_roe twierdzi, że wraca ultracienki Edge z baterią 4300 mAh; leakerzy nie zgadzają się co do ekranu (5,8 czy 6,8 cala) i grubości.',
    },
    sources: ['@kro_roe (X)', '@SPYGO19726 (X)', 'Notebookcheck'],
  },
  {
    id: 'galaxy-z-trifold-2',
    name: 'Galaxy Z TriFold 2',
    category: 'galaxy-z',
    line: 'Galaxy Z TriFold',
    thumbnail: 'trifold',
    expectedAt: '2027',
    summary: {
      en: "Leaker Lanzuk says the sequel will be thinner, lighter and tougher at a price near the original's $2,899, possibly launching earlier than planned.",
      pl: 'Leaker Lanzuk twierdzi, że następca będzie cieńszy, lżejszy i wytrzymalszy, w cenie bliskiej 2899 USD oryginału, a premiera może przyjść wcześniej.',
    },
    sources: [
      'Lanzuk (Naver)',
      'GalaxyClub',
      'Android Authority',
      '9to5Google',
    ],
  },
  {
    id: 'galaxy-z-fold9',
    name: 'Galaxy Z Fold9',
    category: 'galaxy-z',
    line: 'Galaxy Z Fold',
    thumbnail: 'fold',
    expectedAt: '2027-07',
    summary: {
      en: 'GalaxyClub found the codename H9 for the Fold9, expected at the summer 2027 Unpacked alongside an Ultra model.',
      pl: 'GalaxyClub znalazł nazwę kodową H9 dla Fold9, którego premiery można się spodziewać na letnim Unpacked 2027 razem z modelem Ultra.',
    },
    sources: ['GalaxyClub', 'Android Authority', '9to5Google'],
  },
  {
    id: 'galaxy-z-fold9-ultra',
    name: 'Galaxy Z Fold9 Ultra',
    category: 'galaxy-z',
    line: 'Galaxy Z Fold Ultra',
    thumbnail: 'fold',
    expectedAt: '2027-07',
    summary: {
      en: 'GalaxyClub links codename Q9A to a Fold9 Ultra; tipster TheGalox also lists a Fold9 Pro with better battery, thickness and weight.',
      pl: 'GalaxyClub łączy nazwę kodową Q9A z Fold9 Ultra; informator TheGalox wymienia też Fold9 Pro z lepszą baterią, grubością i wagą.',
    },
    sources: ['GalaxyClub', 'TheGalox (X)', 'Android Authority', '9to5Google'],
  },
  {
    id: 'galaxy-z-flip9',
    name: 'Galaxy Z Flip9',
    category: 'galaxy-z',
    line: 'Galaxy Z Flip',
    thumbnail: 'flip',
    expectedAt: '2027-07',
    summary: {
      en: 'A Weibo tipster claimed the Flip line might end, but GalaxyClub later found codename B9 for a Flip9 due in summer 2027.',
      pl: 'Informator z Weibo sugerował koniec serii Flip, ale GalaxyClub znalazł potem nazwę kodową B9 dla Flip9 na lato 2027 roku.',
    },
    sources: ['GalaxyClub', 'SamMobile', 'Android Authority'],
  },
  {
    id: 'galaxy-s27',
    name: 'Galaxy S27 / S27+',
    category: 'galaxy-s',
    line: 'Galaxy S',
    thumbnail: 'punch-hole',
    expectedAt: '2027-H1',
    summary: {
      en: 'ETNews says the base S27 and S27+ return in early 2027 as part of a four-model lineup alongside a new Pro and the Ultra.',
      pl: 'Według ETNews podstawowy S27 i S27+ wrócą na początku 2027 roku jako część czterech modeli, obok nowego Pro i Ultra.',
    },
    sources: ['ETNews', '9to5Google'],
  },
  {
    id: 'galaxy-s27-pro',
    name: 'Galaxy S27 Pro',
    category: 'galaxy-s',
    line: 'Galaxy S Pro',
    thumbnail: 'punch-hole',
    expectedAt: '2027-H1',
    summary: {
      en: 'ETNews reports a new fourth flagship between the Plus and Ultra: a 6.47-inch OLED phone with Ultra-class specs but no S Pen.',
      pl: 'ETNews donosi o nowym, czwartym flagowcu między Plus a Ultra: 6,47 cala OLED, parametry zbliżone do Ultra, ale bez rysika S Pen.',
    },
    sources: ['ETNews', '9to5Google'],
  },
  {
    id: 'galaxy-s27-ultra',
    name: 'Galaxy S27 Ultra',
    category: 'galaxy-s',
    line: 'Galaxy S Ultra',
    thumbnail: 'punch-hole',
    expectedAt: '2027-H1',
    summary: {
      en: 'OnLeaks CAD renders show a horizontal camera bar, a 5,700mAh battery, 60W charging, Qi2 magnets and a Snapdragon 8 Elite Gen 6 chip.',
      pl: 'Rendery OnLeaks pokazują poziomą wyspę aparatów, baterię 5700 mAh, ładowanie 60 W, magnesy Qi2 i układ Snapdragon 8 Elite Gen 6.',
    },
    sources: ['OnLeaks', 'Android Headlines', 'SamMobile'],
  },
  {
    id: 'galaxy-a58',
    name: 'Galaxy A58',
    category: 'galaxy-a',
    line: 'Galaxy A',
    thumbnail: 'punch-hole',
    expectedAt: '2027-H1',
    summary: {
      en: 'A Chinese CCC certification for model SM-A5860 lists 45W charging, the same as the A57; launch is expected in early 2027.',
      pl: 'Chiński certyfikat CCC modelu SM-A5860 wymienia ładowanie 45 W, tak jak w A57; premiera spodziewana na początku 2027 roku.',
    },
    sources: ['ZionsAnvin (X)', 'SamMobile', 'Android Headlines'],
  },
  {
    id: 'galaxy-a38',
    name: 'Galaxy A38',
    category: 'galaxy-a',
    line: 'Galaxy A',
    thumbnail: 'punch-hole',
    expectedAt: '2027-H1',
    summary: {
      en: 'GalaxyClub says the A38 gets a rated 5,882mAh battery (likely sold as 6,000mAh), about 20% more than the A37.',
      pl: 'Według GalaxyClub A38 dostanie baterię o pojemności znamionowej 5882 mAh (pewnie sprzedawaną jako 6000 mAh), o ok. 20% większą niż w A37.',
    },
    sources: ['GalaxyClub', 'SamMobile', 'Android Headlines'],
  },
];
