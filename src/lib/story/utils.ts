import { API_BASE_URL } from "@/src/services/api/api";
import { Media } from "@/src/types/Story.type";

export function getMediaUrl(
  media: Media | undefined,
  isThumbnail: boolean = false,
): string | null {
  if (!media?.path) return null;

  return isThumbnail
    ? `${API_BASE_URL}/uploads/${media.thumbnail}`
    : `${API_BASE_URL}/uploads/${media.path}`;
}
