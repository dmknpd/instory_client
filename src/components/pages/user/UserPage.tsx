"use client";

import { useParams } from "next/navigation";
import { useMe } from "@/src/hooks/auth/useAuth";
import { useUser } from "@/src/hooks/user/useUser";
import { UserProfile } from "@/src/components/organisms/user/UserProfile";
import { Loader } from "@/src/components/atom/Loader";
import { ErrorMessage } from "@/src/components/atom/ErrorMessage";

export function UserPage() {
  const params = useParams<{ id?: string }>();
  const rawId = params.id;
  const targetUserId = rawId ? Number(rawId) : undefined;

  const { user: me, isPending: isMeLoading } = useMe();

  // Resolve whose profile to show
  const isOwnProfile = !targetUserId || targetUserId === me?.id;

  const { data: otherUserData, isLoading: isOtherLoading } = useUser(
    isOwnProfile ? undefined : targetUserId,
    { enabled: !isOwnProfile },
  );

  const user = isOwnProfile ? me : otherUserData?.data;
  const isLoading = isOwnProfile ? isMeLoading : isOtherLoading;

  if (isLoading) {
    return <Loader />;
  }

  if (!user) {
    return <ErrorMessage />;
  }

  return <UserProfile user={user} isOwnProfile={isOwnProfile} />;
}
