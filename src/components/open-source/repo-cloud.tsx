"use client";

import type { CSSProperties } from "react";
import { cloud } from "@/data/open-source";
import { useOssFilter } from "./filter-context";

/** Upstream repo stickers — size = merged PRs. Repos with PRs below filter the explorer and jump to #prs. */
export function RepoCloud() {
  const { setRepo, setStatus } = useOssFilter();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "28px 26px" }}>
      {cloud.map((c) => {
        const size = Number((20 + c.count * 2.2).toFixed(0));
        const style = {
          "--r": `${c.r}deg`,
          // design size on desktop; scaled down on narrow phones so the biggest sticker still fits
          fontSize: `min(${size}px, ${(size * 0.2).toFixed(1)}vw)`,
          background: c.bg,
          color: c.fg,
        } as CSSProperties;
        const pill = (
          <span
            className="mono"
            style={{ fontSize: 12, letterSpacing: 0, border: "2px solid currentColor", borderRadius: 999, padding: "3px 9px" }}
          >
            {c.count} PRs
          </span>
        );
        if (c.repo) {
          const repo = c.repo;
          return (
            <a
              key={c.name}
              className="cloud"
              href="#prs"
              style={style}
              onClick={() => {
                setRepo(repo);
                setStatus("all");
              }}
              aria-label={`${c.name}, ${c.count} PRs — filter the list below`}
            >
              {c.name}
              {pill}
            </a>
          );
        }
        return (
          <a
            key={c.name}
            className="cloud"
            href={`https://github.com/${c.name}/pulls?q=author%3AAbhay030405`}
            style={style}
          >
            {c.name}
            {pill}
          </a>
        );
      })}
    </div>
  );
}
