export const CATEGORY_SLUGS = [
  'galaxy-s',
  'galaxy-note',
  'galaxy-z',
  'galaxy-a',
  'galaxy-m',
  'galaxy-j',
  'galaxy-xcover',
  'galaxy-other',
  'other',
] as const;

export type CategorySlug = (typeof CATEGORY_SLUGS)[number];

export type CategoryFilter = CategorySlug | 'all';

export function isCategorySlug(value: string): value is CategorySlug {
  return CATEGORY_SLUGS.some((slug) => slug === value);
}
