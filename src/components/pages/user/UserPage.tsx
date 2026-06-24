"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useMe } from "@/src/hooks/auth/useAuth";
import { useUser } from "@/src/hooks/user/useUser";
import { UserProfile } from "@/src/components/organisms/user/UserProfile";
import { Loader } from "@/src/components/atom/Loader";
import { ErrorMessage } from "@/src/components/atom/ErrorMessage";

export function UserPage() {
  const router = useRouter();
  const params = useParams<{ id?: string }>();
  const rawId = params.id;
  const targetUserId = rawId ? Number(rawId) : undefined;

  const { user: me, isPending: isMeLoading } = useMe();

  // If viewing own profile via /users/:id, redirect to /users/me
  const isOwnProfile = !targetUserId || targetUserId === me?.id;

  useEffect(() => {
    if (targetUserId && me && targetUserId === me.id) {
      router.replace("/users/me");
    }
  }, [targetUserId, me, router]);

  const { data: otherUserData, isLoading: isOtherLoading } = useUser(
    isOwnProfile ? undefined : targetUserId,
    { enabled: !isOwnProfile },
  );

  const user = isOwnProfile ? me : otherUserData?.data;
  const isLoading = isOwnProfile ? isMeLoading : isOtherLoading;

  // Show loader during redirect or initial load
  if (isLoading || (targetUserId && me && targetUserId === me.id)) {
    return <Loader />;
  }

  if (!user) {
    return <ErrorMessage />;
  }

  return <UserProfile user={user} isOwnProfile={isOwnProfile} />;
}
