"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  async function copy() {
    if (timer.current) clearTimeout(timer.current);

    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
      timer.current = setTimeout(() => setStatus("idle"), 2200);
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="copy-email">
      <button type="button" className="copy-email-button" onClick={copy}>
        {status === "copied" ? (
          <Check size={16} aria-hidden />
        ) : (
          <Copy size={16} aria-hidden />
        )}
        {status === "copied" ? "Copied" : "Copy email"}
      </button>
      <span aria-live="polite" className="sr-only">
        {status === "copied" && "Email copied to clipboard."}
        {status === "failed" &&
          "Copy failed. You can select and copy the email address."}
      </span>
      {status === "failed" && (
        <p className="copy-error" aria-hidden>
          Copy failed. Select the address to copy it.
        </p>
      )}
    </div>
  );
}
