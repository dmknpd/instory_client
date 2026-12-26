"use client";

import { Copy, Check } from "lucide-react";
import { useState } from "react";

import { Button } from "@/src/components/ui/button";

const CREDENTIALS = { email: "user@mail.com", password: "1234" };

function CopyRow({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="flex items-center justify-between gap-3 text-sm">
      <span className="text-muted-foreground">
        {label}: <span className="text-foreground">{value}</span>
      </span>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label={`Copy ${label}`}
        onClick={copy}
      >
        {copied ? <Check /> : <Copy />}
      </Button>
    </div>
  );
}

export function TestCredentials() {
  return (
    <div className="fixed bottom-4 right-4 z-50 rounded-lg border bg-card p-3 shadow-md">
      <p className="mb-1 text-sm font-medium">Test Credentials</p>
      <CopyRow label="email" value={CREDENTIALS.email} />
      <CopyRow label="password" value={CREDENTIALS.password} />
    </div>
  );
}
