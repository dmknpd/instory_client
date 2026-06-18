import { API_BASE_URL } from "@/src/services/api/api";
import { Media } from "@/src/types/Story.type";

export function getSrcSetUrl(media: Media | undefined): string | undefined {
  if (!media?.srcSet) return;

  return media.srcSet
    .split(", ")
    .map((entry) => {
      const [path, descriptor] = entry.split(" ");
      return `${API_BASE_URL}/uploads/${path} ${descriptor}`;
    })
    .join(", ");
}

export function getMediaUrl(
  media: Media | undefined,
  isThumbnail: boolean = false,
): string | undefined {
  if (!media?.path) return;

  return isThumbnail
    ? `${API_BASE_URL}/uploads/${media.thumbnail}`
    : `${API_BASE_URL}/uploads/${media.path}`;
}
