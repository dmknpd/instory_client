export const storyKeys = {
  all: ["story"] as const,
  lists: () => [...storyKeys.all, "list"] as const,
  list: (
    page: number,
    limit: number,
    sortDir: "ASC" | "DESC",
    userId?: number,
  ) => [...storyKeys.lists(), { page, limit, sortDir, userId }] as const,
  infiniteLists: () => [...storyKeys.all, "list", "infinite"] as const,
  infiniteList: (limit: number, sortDir: "ASC" | "DESC", userId?: number) =>
    [...storyKeys.infiniteLists(), { limit, sortDir, userId }] as const,
  draftLists: () => [...storyKeys.all, "drafts"] as const,
  draftList: (page: number, limit: number, sortDir: "ASC" | "DESC") =>
    [...storyKeys.draftLists(), { page, limit, sortDir }] as const,
  infiniteDraftLists: () => [...storyKeys.all, "drafts", "infinite"] as const,
  infiniteDraftList: (limit: number, sortDir: "ASC" | "DESC") =>
    [...storyKeys.infiniteDraftLists(), { limit, sortDir }] as const,
  popularLists: () => [...storyKeys.all, "popular"] as const,
  popularList: (page: number, limit: number, sortDir: "ASC" | "DESC") =>
    [...storyKeys.popularLists(), { page, limit, sortDir }] as const,
  likedLists: () => [...storyKeys.all, "liked"] as const,
  likedList: (page: number, limit: number, sortDir: "ASC" | "DESC") =>
    [...storyKeys.likedLists(), { page, limit, sortDir }] as const,
  infiniteLikedLists: () => [...storyKeys.all, "liked", "infinite"] as const,
  infiniteLikedList: (limit: number, sortDir: "ASC" | "DESC") =>
    [...storyKeys.infiniteLikedLists(), { limit, sortDir }] as const,
  details: () => [...storyKeys.all, "detail"] as const,
  detail: (id: number) => [...storyKeys.details(), id] as const,
};
