/** Resolves an image key/defaultSrc pair to the URL that should actually be rendered. */
export function resolveImageSrc(key: string, defaultSrc: string | undefined, overriddenImageKeys: Set<string>): string | undefined {
  if (overriddenImageKeys.has(key)) return `/.netlify/functions/image-get?key=${encodeURIComponent(key)}`;
  return defaultSrc;
}
