import { describe, expect, it } from 'vitest';
import { sourceHost } from './source';

describe('sourceHost', () => {
  it('drops the www, en and news subdomains', () => {
    expect(sourceHost('https://www.gsmarena.com/x.php')).toBe('gsmarena.com');
    expect(sourceHost('https://en.wikipedia.org/wiki/X')).toBe('wikipedia.org');
    expect(sourceHost('https://news.samsung.com/global/x')).toBe('samsung.com');
  });

  it('keeps other subdomains', () => {
    expect(sourceHost('https://image-us.samsung.com/x')).toBe(
      'image-us.samsung.com',
    );
  });
});
