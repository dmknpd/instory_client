const CLOUDFRONT_URL = process.env.NEXT_PUBLIC_CLOUDFRONT_URL;

interface SrcSet {
  key: string;
  width: number;
}

export function buildSrcSet(srcSet: string | undefined): string | undefined {
  if (!srcSet) return;

  try {
    const entries: SrcSet[] = JSON.parse(srcSet);

    return entries
      .map((entry) => `${CLOUDFRONT_URL}/${entry.key} ${entry.width}w`)
      .join(", ");
  } catch {
    console.error("Invalid srcSet format");
    return;
  }
}

export function buildPublicUrl(key: string | undefined): string | undefined {
  if (!key) return;

  return `${CLOUDFRONT_URL}/${key}`;
}
