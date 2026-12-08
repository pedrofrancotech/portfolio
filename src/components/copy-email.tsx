"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type CopyEmailProps = {
  email: string;
};

type CopyState = "idle" | "copied" | "error";

async function writeToClipboard(text: string): Promise<boolean> {
  if (window.isSecureContext && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to the selection-based fallback.
    }
  }

  const previouslyFocused = document.activeElement as HTMLElement | null;
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.top = "0";
  field.style.left = "-9999px";
  field.style.opacity = "0";
  document.body.appendChild(field);
  field.select();
  field.setSelectionRange(0, text.length);

  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    field.remove();
    previouslyFocused?.focus({ preventScroll: true });
  }
}

export function CopyEmail({ email }: CopyEmailProps) {
  const [state, setState] = useState<CopyState>("idle");
  const resetTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
    };
  }, []);

  const copy = async () => {
    if (resetTimer.current) window.clearTimeout(resetTimer.current);

    const copied = await writeToClipboard(email);
    setState(copied ? "copied" : "error");
    resetTimer.current = window.setTimeout(
      () => setState("idle"),
      copied ? 2200 : 3500,
    );
  };

  const label =
    state === "copied"
      ? "Copied"
      : state === "error"
        ? "Use the email link"
        : "Copy email";

  return (
    <button
      type="button"
      className="copy-email"
      onClick={copy}
      data-state={state}
    >
      {state === "copied" ? (
        <Check size={12} strokeWidth={1.6} aria-hidden="true" />
      ) : (
        <Copy size={12} strokeWidth={1.6} aria-hidden="true" />
      )}
      <span>{label}</span>
      <span className="sr-only" role="status" aria-live="polite">
        {state === "copied"
          ? "Email address copied to clipboard."
          : state === "error"
            ? "Could not copy automatically. Please use the email link."
            : ""}
      </span>
    </button>
  );
}
