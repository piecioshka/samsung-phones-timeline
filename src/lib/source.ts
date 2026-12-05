/** Host of a source URL without "www.", e.g. "samsung.com" or "gsmarena.com". */
export function sourceHost(url: string): string {
  const { hostname } = new URL(url);
  return hostname.replace(/^(www|en|news)\./, '');
}
