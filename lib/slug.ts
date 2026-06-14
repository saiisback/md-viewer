const FALLBACK_SLUG = "note";

export function slugify(input: string) {
  const slug = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);

  return slug || FALLBACK_SLUG;
}

export function randomSuffix() {
  return Math.random().toString(36).slice(2, 8);
}
