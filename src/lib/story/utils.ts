import { Media } from "@/src/types/Story.type";

const CLOUDFRONT_URL =
  process.env.NEXT_PUBLIC_CLOUDFRONT_URL || "http://localhost:3000/uploads";

export function getSrcSetUrl(media: Media | undefined): string | undefined {
  // srcSet now comes from the backend as full CloudFront URLs
  return media?.srcSet;
}

export function getMediaUrl(
  media: Media | undefined,
  isThumbnail: boolean = false,
): string | undefined {
  if (!media?.path) return;

  const key = isThumbnail ? media.thumbnail : media.path;

  return `${CLOUDFRONT_URL}/${key}`;
}
