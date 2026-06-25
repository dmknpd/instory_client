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

/**
 * Wrap a File with a page index prefix in its name so the backend
 * Example: photo.jpg → __p2__photo.jpg
 */
export function indexFile(file: File, index: number): File {
  return new File([file], `__p${index}__${file.name}`, {
    type: file.type,
    lastModified: file.lastModified,
  });
}
