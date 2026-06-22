import { Media } from "@/src/types/Story.type";

const CLOUDFRONT_URL = process.env.NEXT_PUBLIC_CLOUDFRONT_URL;

interface SrcSet {
  key: string;
  width: number;
}

export function getSrcSetUrl(media: Media | undefined): string | undefined {
  if (!media?.srcSet) return;

  try {
    const entries: SrcSet[] = JSON.parse(media.srcSet);

    return entries
      .map((entry) => `${CLOUDFRONT_URL}/${entry.key} ${entry.width}w`)
      .join(", ");
  } catch {
    console.error("Invalid srcSet format");
    return;
  }
}

export function getMediaUrl(
  media: Media | undefined,
  isThumbnail: boolean = false,
): string | undefined {
  if (!media?.path) return;

  const key = isThumbnail ? media.thumbnail : media.path;

  return `${CLOUDFRONT_URL}/${key}`;
}
