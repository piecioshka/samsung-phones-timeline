import type { Device } from '@/data/devices';
import type { CategoryFilter } from './categories';

export interface Launch {
  /** ISO date (YYYY-MM-DD) of the announcement day. */
  date: string;
  /** Keynote tagline or name; undefined for press-release launches. */
  event?: string;
  devices: Device[];
}

export interface TimelineYear {
  year: number;
  deviceCount: number;
  launches: Launch[];
}

export function announcementYear(device: Device): number {
  return Number(device.announcedAt.slice(0, 4));
}

export function filterByCategory<T extends Pick<Device, 'category'>>(
  items: T[],
  filter: CategoryFilter,
): T[] {
  if (filter === 'all') return items;
  return items.filter((item) => item.category === filter);
}

export function sortNewestFirst(devices: Device[]): Device[] {
  return devices.toSorted((a, b) => b.announcedAt.localeCompare(a.announcedAt));
}

export function buildTimeline(devices: Device[]): TimelineYear[] {
  const years: TimelineYear[] = [];

  for (const device of sortNewestFirst(devices)) {
    const year = announcementYear(device);
    let current = years.at(-1);
    if (!current || current.year !== year) {
      current = { year, deviceCount: 0, launches: [] };
      years.push(current);
    }
    current.deviceCount += 1;

    let launch = current.launches.at(-1);
    if (!launch || launch.date !== device.announcedAt) {
      launch = { date: device.announcedAt, event: device.event, devices: [] };
      current.launches.push(launch);
    }
    if (!launch.event && device.event) launch.event = device.event;
    launch.devices.push(device);
  }

  return years;
}

export interface YearRange {
  first: number;
  last: number;
}

/** Earliest and latest announcement years in the list, or null when empty. */
export function yearRange(devices: Device[]): YearRange | null {
  if (devices.length === 0) return null;
  const years = devices.map(announcementYear);
  return { first: Math.min(...years), last: Math.max(...years) };
}

/**
 * Label of an announcement date: the ISO date itself (YYYY-MM-DD), or the
 * month (YYYY-MM) when only the month is known.
 */
export function formatLaunchDate(isoDate: string): string {
  return isoDate;
}

/** True when the date names only a month (YYYY-MM), not a day. */
export function isMonthOnly(isoDate: string): boolean {
  return /^\d{4}-\d{2}$/.test(isoDate);
}

const pad = (value: number) => String(value).padStart(2, '0');

const zoneFormats = new Map<string, Intl.DateTimeFormat>();

function zoneFormat(timeZone: string | null): Intl.DateTimeFormat {
  const key = timeZone ?? '';
  let format = zoneFormats.get(key);
  if (!format) {
    format = new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      hourCycle: 'h23',
      timeZoneName: 'short',
      timeZone: timeZone ?? undefined,
    });
    zoneFormats.set(key, format);
  }
  return format;
}

/**
 * ISO date and 24-hour time of an instant in an IANA time zone, with the
 * zone's short name: "2026-12-05 14:10 UTC". Pass `null` as the zone to use
 * the runtime's own: the visitor's zone in the browser.
 */
export function formatDateTime(
  isoInstant: string,
  timeZone: string | null = 'UTC',
): string {
  const parts = Object.fromEntries(
    zoneFormat(timeZone)
      .formatToParts(new Date(isoInstant))
      .map((part) => [part.type, part.value]),
  );
  const date = `${parts.year}-${pad(Number(parts.month))}-${pad(Number(parts.day))}`;
  const time = `${pad(Number(parts.hour))}:${parts.minute}`;
  return `${date} ${time} ${parts.timeZoneName}`;
}
