"use client";

import { useEffect, useRef } from "react";
import { io, type Socket } from "socket.io-client";
import { useTokenStore } from "@/src/lib/tokenStore";
import { WsResponse } from "@/src/types/Response.type";
import type { Notification } from "@/src/types/Notification.type";
import { useOnNotification } from "@/src/hooks/notification/useNotification";

const SOCKET_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api"
).replace(/\/api$/, "");

export function useSocket(): React.RefObject<Socket | null> {
  const socketRef = useRef<Socket | null>(null);
  const token = useTokenStore((state) => state.token);
  const handleNotification = useOnNotification();

  useEffect(() => {
    if (!token) {
      if (socketRef.current) {
        console.log("[WS] Token cleared, disconnecting");
        socketRef.current.disconnect();
        socketRef.current = null;
      }
      return;
    }

    const socket = io(SOCKET_URL, {
      auth: { token },
      transports: ["websocket", "polling"],
    });

    socketRef.current = socket;

    socket.on("connect", () => {
      console.log("[WS] Connected:", socket.id);
      socket.emit("ping");
    });

    socket.on("pong", (data: WsResponse<{ timestamp: number }>) => {
      console.log("[WS] Pong received:", data.data?.timestamp);
    });

    socket.on("connect_error", (error: Error) => {
      console.error("[WS] Connection error:", error.message);
    });

    socket.on("disconnect", (reason: string) => {
      console.log("[WS] Disconnected:", reason);
    });

    //Notifications
    socket.on("notification:new", (data: WsResponse<Notification>) => {
      handleNotification(data.data);
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [token]);

  return socketRef;
}
