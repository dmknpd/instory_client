"use client";

import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { toast as hotToast, type Toast } from "react-hot-toast";
import type { Notification } from "@/src/types/Notification.type";
import { NOTIFICATION_TEXT } from "@/src/lib/notification/utils";
import { cn } from "@/src/lib/utils";
import { Avatar } from "@/src/components/molecule/user/Avatar";
import { Button } from "../../ui/button";

interface NotificationToastProps {
  t: Toast;
  notification: Notification;
}

export function NotificationToast({ t, notification }: NotificationToastProps) {
  const router = useRouter();
  const { actor, type, story } = notification;

  const handleClick = () => {
    hotToast.dismiss(t.id);
    router.push(`/stories/${story.id}`);
  };

  return (
    <div
      onClick={handleClick}
      className={cn(
        "flex items-center gap-3 p-3 rounded-lg shadow-lg cursor-pointer",
        "bg-card border border-border max-w-sm w-full",
        t.visible ? "animate-enter" : "animate-leave",
      )}
    >
      <Avatar user={actor} size={40} />

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className="text-sm truncate">
          <span className="font-semibold">{actor.username}</span>{" "}
          <span className="text-muted-foreground">
            {NOTIFICATION_TEXT[type]}
          </span>
        </p>
      </div>

      {/* Close button */}
      <Button
        variant="ghost"
        onClick={(e) => {
          e.stopPropagation();
          hotToast.dismiss(t.id);
        }}
        aria-label="Dismiss"
      >
        <X className="size-4" />
      </Button>
    </div>
  );
}
