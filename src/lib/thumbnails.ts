// Hand-drawn phone pictograms, one per form factor. Every icon shares a 48x48
// canvas, a 2.5px stroke in the current text color, and marks one defining
// detail with the `accent` class (home button, camera hole, hinge, S Pen...).

const THUMBNAILS = {
  keypad: `<rect x="14" y="4" width="20" height="40" rx="3"/><rect x="17.5" y="8" width="13" height="12" rx="1"/><circle cx="19" cy="26" r="1"/><circle cx="24" cy="26" r="1"/><circle cx="29" cy="26" r="1"/><circle cx="19" cy="31" r="1"/><circle class="accent fill" cx="24" cy="31" r="1.3"/><circle cx="29" cy="31" r="1"/><circle cx="19" cy="36" r="1"/><circle cx="24" cy="36" r="1"/><circle cx="29" cy="36" r="1"/>`,
  qwerty: `<rect x="6" y="9" width="36" height="17" rx="3"/><rect x="6" y="28" width="36" height="12" rx="3"/><path d="M11 32h26M11 36h26" stroke-dasharray="1.5 2.5"/><path class="accent" d="M20 36h8"/>`,
  'home-button': `<rect x="14" y="4" width="20" height="40" rx="4"/><path d="M21 8h6"/><rect class="accent fill" x="20.5" y="38.25" width="7" height="2.5" rx="1.25"/>`,
  touch: `<rect x="14" y="4" width="20" height="40" rx="4"/><path d="M21 8h6"/><circle class="accent fill" cx="19" cy="39.5" r="1"/><circle class="accent fill" cx="24" cy="39.5" r="1"/><circle class="accent fill" cx="29" cy="39.5" r="1"/>`,
  edge: `<rect x="13" y="4" width="22" height="40" rx="6"/><path class="accent" d="M16.5 10v28M31.5 10v28"/>`,
  waterdrop: `<rect x="13" y="4" width="22" height="40" rx="5"/><path class="accent fill" d="M20.5 4h7a3.5 3.5 0 0 1-7 0z"/>`,
  'punch-hole': `<rect x="13" y="4" width="22" height="40" rx="5"/><circle class="accent fill" cx="24" cy="9" r="1.8"/>`,
  rugged: `<rect x="13" y="5" width="22" height="38" rx="3"/><path d="M11 12V8a3 3 0 0 1 3-3h4M30 5h4a3 3 0 0 1 3 3v4M37 36v4a3 3 0 0 1-3 3h-4M18 43h-4a3 3 0 0 1-3-3v-4"/><rect class="accent fill" x="35.5" y="17" width="3" height="7" rx="1.5"/>`,
  stylus: `<rect x="9" y="4" width="21" height="40" rx="4"/><circle cx="19.5" cy="8.5" r="1"/><path class="accent" d="M38 7v27l-1.5 6-1.5-6V7z"/>`,
  fold: `<path d="M22 6H10a3 3 0 0 0-3 3v30a3 3 0 0 0 3 3h12"/><path d="M26 6h12a3 3 0 0 1 3 3v30a3 3 0 0 1-3 3H26"/><path class="accent" d="M24 6v36"/>`,
  flip: `<rect x="14" y="3" width="20" height="20" rx="4"/><rect x="14" y="25" width="20" height="20" rx="4"/><path class="accent" d="M17 24h14"/>`,
  trifold: `<rect x="4" y="9" width="40" height="30" rx="3"/><path class="accent" d="M17.3 9v30M30.7 9v30"/>`,
  camera: `<rect x="6" y="13" width="36" height="24" rx="3"/><path d="M10 10h7"/><circle cx="27" cy="25" r="7.5"/><circle class="accent" cx="27" cy="25" r="3"/>`,
} as const;

export type ThumbnailKey = keyof typeof THUMBNAILS;

export function isThumbnailKey(value: string): value is ThumbnailKey {
  return Object.hasOwn(THUMBNAILS, value);
}

export function thumbnailMarkup(key: ThumbnailKey): string {
  return THUMBNAILS[key];
}
