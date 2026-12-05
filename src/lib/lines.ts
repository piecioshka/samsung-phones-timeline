import type { Device } from '@/data/devices';
import type { Rumor } from '@/data/rumors';
import { CATEGORY_SLUGS, type CategorySlug } from './categories';
import { sortFurthestFirst } from './rumors';
import type { ThumbnailKey } from './thumbnails';
import { announcementYear, sortNewestFirst } from './timeline';

/**
 * Product families Samsung sold under one name across generations. Every
 * device and every rumor names one, and the index at the bottom of the page
 * groups the timeline by it. Generation markers (numbers, years, "5G") stay
 * out of the line; suffixes Samsung kept across generations (Plus, Ultra, FE,
 * mini, Active...) make a line of their own. Grouped by category, in
 * navigation order.
 */
export const PRODUCT_LINES = [
  // galaxy-s
  'Galaxy S',
  'Galaxy S Advance',
  'Galaxy S Duos',
  'Galaxy S mini',
  'Galaxy S Active',
  'Galaxy S zoom',
  'Galaxy S Neo',
  'Galaxy S Edge',
  'Galaxy S Plus',
  'Galaxy S Lite',
  'Galaxy S Ultra',
  'Galaxy S FE',
  'Galaxy S Pro',
  // galaxy-note
  'Galaxy Note',
  'Galaxy Note Neo',
  'Galaxy Note Edge',
  'Galaxy Note Plus',
  'Galaxy Note Lite',
  'Galaxy Note Ultra',
  // galaxy-z
  'Galaxy Z Fold',
  'Galaxy Z Flip',
  'Galaxy Z Flip FE',
  'Galaxy Z TriFold',
  'Galaxy Z Fold Ultra',
  'Galaxy Z Slide',
  // galaxy-a
  'Galaxy A',
  // galaxy-m
  'Galaxy M',
  // galaxy-j
  'Galaxy J',
  // galaxy-xcover
  'Galaxy XCover',
  'Galaxy Rugby',
  'Galaxy XCover Pro',
  'Galaxy XCover FieldPro',
  // galaxy-other
  'Galaxy',
  'Galaxy Spica',
  'Galaxy 3',
  'Galaxy 5',
  'Galaxy 551',
  'Nexus',
  'Galaxy Ace',
  'Galaxy Mini',
  'Galaxy Fit',
  'Galaxy Gio',
  'Galaxy Indulge',
  'Galaxy Pro',
  'Galaxy Prevail',
  'Galaxy R',
  'Galaxy Y',
  'Galaxy W',
  'Galaxy Attain',
  'Galaxy Exhilarate',
  'Galaxy Beam',
  'Galaxy Pocket',
  'Galaxy Appeal',
  'Galaxy Chat',
  'Galaxy Trend',
  'Galaxy Reverb',
  'Galaxy Rush',
  'Galaxy Stellar',
  'Galaxy Victory',
  'Galaxy Music',
  'Galaxy Stratosphere',
  'Galaxy Axiom',
  'Galaxy Admire',
  'Galaxy Grand',
  'Galaxy Young',
  'Galaxy Fame',
  'Galaxy Express',
  'Galaxy Star',
  'Galaxy Mega',
  'Galaxy Core',
  'Galaxy Amp',
  'Galaxy Discover',
  'Galaxy Exhibit',
  'Galaxy Ring',
  'Galaxy Light',
  'Galaxy K zoom',
  'Galaxy Avant',
  'Galaxy Alpha',
  'Galaxy On',
  // other
  'Omnia',
  'Omnia Pro',
  'Intrepid',
  'Behold',
  'Moment',
  'Wave',
  'Acclaim',
  'Intercept',
  'Transform',
  'Infuse',
  'Droid',
  'Sidekick',
  'Gem',
  'Replenish',
  'Exhibit',
  'Gravity',
  'Conquer',
  'Admire',
  'Focus',
  'Captivate',
  'DoubleTime',
  'Stratosphere',
  'Transfix',
  'Illusion',
  'Rugby',
  'Ativ',
] as const;

export type ProductLine = (typeof PRODUCT_LINES)[number];

export interface YearSpan {
  first: number;
  last: number;
}

export interface ProductLineSummary {
  line: ProductLine;
  category: CategorySlug;
  /** Pictogram of the newest announced model, or of the first rumor. */
  thumbnail: ThumbnailKey;
  /** Announced models, newest first. */
  devices: Device[];
  /** Rumored models, furthest window first. */
  rumors: Rumor[];
  /** Announcement years of the oldest and newest model; absent until one is announced. */
  years?: YearSpan;
}

export interface CategoryLines {
  category: CategorySlug;
  lines: ProductLineSummary[];
}

/**
 * One summary per product line present in `devices` or `rumors`. Lines with
 * nothing announced yet come first, furthest window first; announced lines
 * follow in the order of their latest announcement, newest first. Like the
 * page, the index runs backwards in time.
 */
export function summarizeLines(
  devices: Device[],
  rumors: Rumor[] = [],
): ProductLineSummary[] {
  const byLine = new Map<ProductLine, ProductLineSummary>();

  for (const rumor of sortFurthestFirst(rumors)) {
    const summary = byLine.get(rumor.line);
    if (summary) {
      summary.rumors.push(rumor);
    } else {
      byLine.set(rumor.line, {
        line: rumor.line,
        category: rumor.category,
        thumbnail: rumor.thumbnail,
        devices: [],
        rumors: [rumor],
      });
    }
  }

  for (const device of sortNewestFirst(devices)) {
    const year = announcementYear(device);
    const summary = byLine.get(device.line);
    if (summary?.years) {
      summary.devices.push(device);
      summary.years.first = Math.min(summary.years.first, year);
    } else {
      // First announced model of the line: (re)insert the line here, so the
      // announced lines keep the newest-first order of the timeline.
      byLine.delete(device.line);
      byLine.set(device.line, {
        line: device.line,
        category: device.category,
        thumbnail: device.thumbnail,
        devices: [device],
        rumors: summary?.rumors ?? [],
        years: { first: year, last: year },
      });
    }
  }

  return [...byLine.values()];
}

/** Splits the summaries by category, in navigation order, skipping empty ones. */
export function groupLinesByCategory(
  lines: ProductLineSummary[],
): CategoryLines[] {
  return CATEGORY_SLUGS.map((category) => ({
    category,
    lines: lines.filter((line) => line.category === category),
  })).filter((group) => group.lines.length > 0);
}
