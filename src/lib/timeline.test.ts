import { describe, expect, it } from 'vitest';
import type { Device } from '@/data/devices';
import {
  buildTimeline,
  filterByCategory,
  formatDateTime,
  formatLaunchDate,
  isMonthOnly,
  sortNewestFirst,
  yearRange,
} from './timeline';

function device(
  overrides: Partial<Device> & Pick<Device, 'id' | 'announcedAt'>,
): Device {
  return {
    name: overrides.id,
    category: 'galaxy-note',
    line: 'Galaxy Note',
    thumbnail: 'stylus',
    url: `https://www.samsung.com/${overrides.id}`,
    markets: ['eu'],
    highlight: { en: '', pl: '' },
    ...overrides,
  };
}

const fixture: Device[] = [
  device({
    id: 'a',
    announcedAt: '2024-09-09',
    category: 'galaxy-s',
    event: 'It’s Glowtime',
  }),
  device({ id: 'b', announcedAt: '2026-03-03', category: 'galaxy-note' }),
  device({ id: 'c', announcedAt: '2026-03-03', category: 'galaxy-z' }),
  device({ id: 'd', announcedAt: '2016-09-07', category: 'galaxy-s' }),
  device({ id: 'e', announcedAt: '2026-01-26', category: 'galaxy-xcover' }),
];

describe('filterByCategory', () => {
  it('keeps only devices of the given category', () => {
    expect(filterByCategory(fixture, 'galaxy-s').map((d) => d.id)).toEqual([
      'a',
      'd',
    ]);
  });

  it('returns everything for "all"', () => {
    expect(filterByCategory(fixture, 'all')).toHaveLength(fixture.length);
  });
});

describe('sortNewestFirst', () => {
  it('orders by announcement date descending and keeps input order for ties', () => {
    expect(sortNewestFirst(fixture).map((d) => d.id)).toEqual([
      'b',
      'c',
      'e',
      'a',
      'd',
    ]);
  });

  it('does not mutate the input', () => {
    const copy = [...fixture];
    sortNewestFirst(fixture);
    expect(fixture).toEqual(copy);
  });
});

describe('buildTimeline', () => {
  it('groups devices into years and launch days, newest first', () => {
    const years = buildTimeline(fixture);
    expect(years.map((y) => y.year)).toEqual([2026, 2024, 2016]);

    const [y2026] = years;
    expect(y2026.launches.map((l) => l.date)).toEqual([
      '2026-03-03',
      '2026-01-26',
    ]);
    expect(y2026.launches[0].devices.map((d) => d.id)).toEqual(['b', 'c']);
    expect(y2026.deviceCount).toBe(3);
  });

  it('carries the event name of a launch day when present', () => {
    const years = buildTimeline(fixture);
    const y2024 = years.find((y) => y.year === 2024);
    expect(y2024?.launches[0].event).toBe('It’s Glowtime');
  });

  it('returns an empty list for no devices', () => {
    expect(buildTimeline([])).toEqual([]);
  });
});

describe('yearRange', () => {
  it('returns the earliest and latest announcement years', () => {
    expect(yearRange(fixture)).toEqual({ first: 2016, last: 2026 });
  });

  it('returns null for an empty list', () => {
    expect(yearRange([])).toBeNull();
  });
});

describe('formatDateTime', () => {
  it('formats an instant as ISO date and 24-hour time in UTC by default', () => {
    expect(formatDateTime('2026-09-09T14:10:00Z')).toBe('2026-09-09 14:10 UTC');
  });

  it('shows the UTC calendar day, whatever the offset of the input', () => {
    expect(formatDateTime('2026-09-10T01:30:00+02:00')).toBe(
      '2026-09-09 23:30 UTC',
    );
  });

  it('shifts the date and the time into the given zone', () => {
    expect(formatDateTime('2026-09-09T22:10:00Z', 'Asia/Tokyo')).toBe(
      '2026-09-10 07:10 GMT+9',
    );
    expect(formatDateTime('2026-09-09T14:10:00Z', 'Europe/Warsaw')).toBe(
      '2026-09-09 16:10 GMT+2',
    );
  });

  it('pads midnight hours and single-digit days', () => {
    expect(formatDateTime('2026-01-05T00:05:00Z')).toBe('2026-01-05 00:05 UTC');
  });

  it('uses the local zone of the runtime when the zone is null', () => {
    const local = new Intl.DateTimeFormat().resolvedOptions().timeZone;
    expect(formatDateTime('2026-09-09T14:10:00Z', null)).toBe(
      formatDateTime('2026-09-09T14:10:00Z', local),
    );
  });
});

describe('formatLaunchDate', () => {
  it('keeps the ISO date or month as is', () => {
    expect(formatLaunchDate('2026-03-03')).toBe('2026-03-03');
    expect(formatLaunchDate('2014-03')).toBe('2014-03');
  });
});

describe('isMonthOnly', () => {
  it('tells month-only dates from full dates', () => {
    expect(isMonthOnly('2014-03')).toBe(true);
    expect(isMonthOnly('2014-03-01')).toBe(false);
  });
});
