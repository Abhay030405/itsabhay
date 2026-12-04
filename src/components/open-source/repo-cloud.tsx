"use client";

import type { CSSProperties } from "react";
import { cloud } from "@/data/open-source";
import { useOssFilter } from "./filter-context";

/** Upstream repo stickers — size = merged PRs. Repos with PRs below filter the explorer and jump to #prs. */
export function RepoCloud() {
  const { setRepo, setStatus } = useOssFilter();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "1.75rem 1.625rem" }}>
      {cloud.map((c) => {
        const size = Number((20 + c.count * 2.2).toFixed(0));
        const style = {
          "--r": `${c.r}deg`,
          // design size on desktop; scaled down on narrow phones so the biggest sticker still fits
          fontSize: `min(${(size) / 16}rem, ${(size * 0.2).toFixed(1)}vw)`,
          background: c.bg,
          color: c.fg,
        } as CSSProperties;
        const pill = (
          <span
            className="mono"
            style={{ fontSize: "0.75rem", letterSpacing: 0, border: "0.125rem solid currentColor", borderRadius: "62.4375rem", padding: "0.1875rem 0.5625rem" }}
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
