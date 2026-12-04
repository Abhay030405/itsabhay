"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";

/**
 * Copy text (default: the contact email) and expose which trigger fired, so the
 * matching "Copied!" sticker toast can render next to it for 1.8s.
 */
export function useCopy(text: string = profile.email) {
  const [copied, setCopied] = useState<string>("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const copy = useCallback(
    (from: string) => {
      try {
        void navigator.clipboard?.writeText(text).catch(() => {});
      } catch {
        /* clipboard unavailable — still show feedback */
      }
      setCopied(from);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(""), 1800);
    },
    [text],
  );

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  return { copied, copy };
}
