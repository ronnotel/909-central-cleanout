/** Map catalog labels like "Photo 01" to static files under /public/photos. */

const PHOTO_COUNT = 37;

export function photoSrc(label: string): string | null {
  const match = label.trim().match(/^Photo\s+(\d{1,2})$/i);
  if (!match) return null;
  const n = Number(match[1]);
  if (!Number.isFinite(n) || n < 1 || n > PHOTO_COUNT) return null;
  return `/photos/photo-${String(n).padStart(2, "0")}.jpg`;
}

export function photoNumber(label: string): number | null {
  const match = label.trim().match(/^Photo\s+(\d{1,2})$/i);
  if (!match) return null;
  const n = Number(match[1]);
  if (!Number.isFinite(n) || n < 1 || n > PHOTO_COUNT) return null;
  return n;
}

/** First resolvable still for a lot's photo labels (board card thumbnail). */
export function featuredPhotoSrc(labels: string[] | undefined | null): string | null {
  if (!labels?.length) return null;
  for (const label of labels) {
    const src = photoSrc(label);
    if (src) return src;
  }
  return null;
}
