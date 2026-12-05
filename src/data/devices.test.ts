import { describe, expect, it } from 'vitest';
import { LOCALES } from '@/i18n/ui';
import { CATEGORY_SLUGS } from '@/lib/categories';
import { isThumbnailKey } from '@/lib/thumbnails';
import { MARKETS, devices } from './devices';
import { DATA_UPDATED_ON } from './meta';

const ISO_DATE = /^\d{4}-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?$/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

describe('devices dataset', () => {
  it('has unique ids in slug form', () => {
    const ids = devices.map((d) => d.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(SLUG);
  });

  it('has valid ISO announcement dates or months, not in the future', () => {
    for (const d of devices) {
      expect(d.announcedAt, d.id).toMatch(ISO_DATE);
      expect(Number.isNaN(Date.parse(d.announcedAt)), d.id).toBe(false);
      expect(d.announcedAt.slice(0, 10) <= DATA_UPDATED_ON, d.id).toBe(true);
    }
  });

  it('starts in 2009', () => {
    for (const d of devices) expect(d.announcedAt >= '2009', d.id).toBe(true);
  });

  it('links every device to an https page', () => {
    for (const d of devices) expect(d.url, d.id).toMatch(/^https:\/\/\S+$/);
  });

  it('lists at least one known market per device, without repeats', () => {
    for (const d of devices) {
      expect(d.markets.length, d.id).toBeGreaterThan(0);
      expect(new Set(d.markets).size, d.id).toBe(d.markets.length);
      for (const market of d.markets) expect(MARKETS, d.id).toContain(market);
    }
  });

  it('uses only known categories', () => {
    const known = new Set<string>(CATEGORY_SLUGS);
    for (const d of devices)
      expect(known.has(d.category), `${d.id}: ${d.category}`).toBe(true);
  });

  it('references an existing pictogram for every device', () => {
    for (const d of devices)
      expect(isThumbnailKey(d.thumbnail), `${d.id}: ${d.thumbnail}`).toBe(true);
  });

  it('has a non-empty name and a highlight in every locale', () => {
    for (const d of devices) {
      expect(d.name.trim().length, d.id).toBeGreaterThan(0);
      for (const locale of LOCALES)
        expect(
          d.highlight[locale].trim().length,
          `${d.id} ${locale}`,
        ).toBeGreaterThan(0);
    }
  });

  it('is ordered newest first in the file', () => {
    const dates = devices.map((d) => d.announcedAt);
    const sorted = [...dates].sort((a, b) => b.localeCompare(a));
    expect(dates).toEqual(sorted);
  });

  it('names at most one event per announcement day', () => {
    const eventsByDay = new Map<string, string>();
    for (const d of devices) {
      if (!d.event) continue;
      const known = eventsByDay.get(d.announcedAt);
      if (known) expect(d.event, `${d.id} on ${d.announcedAt}`).toBe(known);
      else eventsByDay.set(d.announcedAt, d.event);
    }
  });

  it('gives month-only dates no event', () => {
    for (const d of devices)
      if (d.announcedAt.length === 7) expect(d.event, d.id).toBeUndefined();
  });

  it('covers every calendar year from 2009 to the last update', () => {
    const years = new Set(
      devices.map((d) => Number(d.announcedAt.slice(0, 4))),
    );
    const last = Number(DATA_UPDATED_ON.slice(0, 4));
    for (let year = 2009; year <= last; year += 1)
      expect(years.has(year), String(year)).toBe(true);
  });

  it('contains no Cyrillic characters, long dashes or Samsung prefixes', () => {
    const text = JSON.stringify(devices);
    expect(/\p{Script=Cyrillic}/u.test(text)).toBe(false);
    expect(/[\u2013\u2014]/.test(text)).toBe(false);
    for (const d of devices) expect(d.name, d.id).not.toMatch(/^Samsung /);
  });
});
