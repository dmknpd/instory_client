"use client";

import { useRef, useEffect } from "react";
import { Loader } from "@/src/components/atom/Loader";

interface InfiniteScrollSentinelProps {
  onIntersect: () => void;
  isLoading: boolean;
  enabled: boolean;
}

export function InfiniteScrollSentinel({
  onIntersect,
  isLoading,
  enabled,
}: InfiniteScrollSentinelProps) {
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && enabled) {
          onIntersect();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [enabled, onIntersect]);

  return (
    <div ref={sentinelRef}>
      {isLoading && (
        <div className="flex justify-center py-6">
          <Loader />
        </div>
      )}
    </div>
  );
}
