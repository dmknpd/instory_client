import { API_BASE_URL } from "@/src/services/api/api";
import { Media } from "@/src/types/Story.type";

export function getMediaUrl(media: Media | undefined): string | null {
  if (!media?.path) return null;
  return `${API_BASE_URL}/uploads/${media.path}`;
}
