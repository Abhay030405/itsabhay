"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ProjectPicker({ children }: { children: ReactNode }) {
  const picker = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const menu = picker.current!;
    function dismiss(event: Event) {
      if (menu.open && !event.composedPath().includes(menu)) menu.open = false;
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape" || !menu.open) return;
      menu.open = false;
      menu.querySelector("summary")?.focus();
    }
    document.addEventListener("pointerdown", dismiss, true);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss, true);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  return (
    <details ref={picker} onClick={event => {
      if (event.target instanceof Element && event.target.closest("a")) event.currentTarget.open = false;
    }}>
      <summary>All projects <span aria-hidden="true">⌄</span></summary>
      <div>{children}</div>
    </details>
  );
}
