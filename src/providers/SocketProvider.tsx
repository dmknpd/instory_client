"use client";

import { useSocket } from "@/src/hooks/useSocket";

export function SocketProvider({ children }: { children: React.ReactNode }) {
  useSocket();

  return children;
}
