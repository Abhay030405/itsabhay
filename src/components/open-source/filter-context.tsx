"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { defaultPrId, type PrState, type RepoKey } from "@/data/open-source";

type RepoFilter = "all" | RepoKey;
type StateFilter = "all" | PrState;

type Ctx = {
  repo: RepoFilter;
  status: StateFilter;
  sel: string;
  setRepo: (r: RepoFilter) => void;
  setStatus: (s: StateFilter) => void;
  setSel: (id: string) => void;
};

const FilterCtx = createContext<Ctx | null>(null);

/** Shared state between the hero sticker cloud and the PR explorer. */
export function OssFilterProvider({ children }: { children: ReactNode }) {
  const [repo, setRepo] = useState<RepoFilter>("all");
  const [status, setStatus] = useState<StateFilter>("all");
  const [sel, setSel] = useState(defaultPrId);
  const value = useMemo(() => ({ repo, status, sel, setRepo, setStatus, setSel }), [repo, status, sel]);
  return <FilterCtx.Provider value={value}>{children}</FilterCtx.Provider>;
}

export function useOssFilter() {
  const c = useContext(FilterCtx);
  if (!c) throw new Error("useOssFilter must be used inside <OssFilterProvider>");
  return c;
}
