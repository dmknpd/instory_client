"use client";

import { useEffect, useRef } from "react";
import { io, type Socket } from "socket.io-client";

const SOCKET_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api"
).replace(/\/api$/, "");

export function useSocket(): React.RefObject<Socket | null> {
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    const token =
      typeof window !== "undefined"
        ? localStorage.getItem("accessToken")
        : null;

    if (!token) {
      console.log("[WS] No access token, skipping connection");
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

    socket.on("pong", (data: unknown) => {
      console.log("[WS] Pong received:", data);
    });

    socket.on("connect_error", (error: Error) => {
      console.error("[WS] Connection error:", error.message);
    });

    socket.on("disconnect", (reason: string) => {
      console.log("[WS] Disconnected:", reason);
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, []);

  return socketRef;
}
