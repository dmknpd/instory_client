export const userKeys = {
  all: ["users"] as const,
  me: () => [...userKeys.all, "me"] as const,
  detail: (id: number) => [...userKeys.all, "detail", id] as const,
};
