import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { NotificationsPage } from "@/src/components/pages/notification/NotificationsPage";
import { notificationKeys } from "@/src/hooks/notification/notificationKeys";
import { notificationApi } from "@/src/services/api/notification/notification.api";

export default async function Page() {
  const queryClient = new QueryClient();

  await Promise.allSettled([
    queryClient.prefetchInfiniteQuery({
      queryKey: notificationKeys.infiniteList(20),
      queryFn: ({ pageParam }) =>
        notificationApi.getNotificationsPaginated(pageParam, 20),
      initialPageParam: 1,
    }),
    queryClient.prefetchQuery({
      queryKey: notificationKeys.unreadCount(),
      queryFn: () => notificationApi.getUnreadCount(),
    }),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotificationsPage />
    </HydrationBoundary>
  );
}
