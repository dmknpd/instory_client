"use client";

import { useEffect } from "react";
import { Button } from "@/src/components/ui/button";

interface RootErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function RootError({ error, reset }: RootErrorProps) {
  useEffect(() => {
    console.error("Unhandled root error:", error);
  }, [error]);

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">Something went wrong</h1>
      <p className="text-muted-foreground text-lg text-center max-w-md">
        An unexpected error occurred. Please try again.
      </p>
      <div className="flex gap-3">
        <Button variant="outline" onClick={reset}>
          Try again
        </Button>
        <Button variant="default" onClick={() => (window.location.href = "/login")}>
          Back to Login
        </Button>
      </div>
    </div>
  );
}
