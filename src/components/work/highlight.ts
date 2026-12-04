import type { CSSProperties } from "react";
import type { CodeLang } from "@/data/projects";

/** Deterministic mulberry32 RNG — identical to the design's `rng(seed)`, so server and client agree. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type Tok = { t: string; s: CSSProperties };

const KW: Record<CodeLang, string[]> = {
  ts: "export const let var function return async await new for of in if else import from type interface true false null".split(" "),
  go: "func package import return go defer for range if else var make chan struct nil true false".split(" "),
  py: "def return for in if not else import from as None True False and or with".split(" "),
};

const S = {
  kw: { color: "#2F47D9", fontWeight: 700 },
  fn: { color: "#121212", fontWeight: 700 },
  str: { background: "#FFC9E2", color: "#121212", borderRadius: "0.1875rem" },
  num: { color: "#2F47D9" },
  com: { color: "#5E5E5E", fontStyle: "italic" },
  ty: { color: "#2F47D9" },
  p: { color: "#121212" },
} satisfies Record<string, CSSProperties>;

/** The design's tiny syntax highlighter (`hl(line, lang)`), ported 1:1. */
export function highlight(line: string, lang: CodeLang): Tok[] {
  const kw = KW[lang];
  const re =
    lang === "py"
      ? /(#.*$)|("[^"]*"|'[^']*')|(\b\d[\d_.]*\b)|([A-Za-z_][\w]*)|(\s+)|([^\s\w])/g
      : /(\/\/.*$)|("[^"]*"|'[^']*'|`[^`]*`)|(\b\d[\d_.]*\b)|([A-Za-z_$][\w$]*)|(\s+)|([^\s\w$])/g;
  const out: Tok[] = [];
  const push = (t: string, s: CSSProperties) => {
    const last = out[out.length - 1];
    if (last && last.s === s) last.t += t;
    else out.push({ t, s });
  };
  let m: RegExpExecArray | null;
  while ((m = re.exec(line)) !== null) {
    if (m[1]) push(m[1], S.com);
    else if (m[2]) push(m[2], S.str);
    else if (m[3]) push(m[3], S.num);
    else if (m[4]) {
      const w = m[4];
      const rest = line.slice(re.lastIndex);
      if (kw.includes(w)) push(w, S.kw);
      else if (/^\s*\(/.test(rest) || /^\s*<[A-Z]/.test(rest)) push(w, S.fn);
      else if (/^[A-Z]/.test(w)) push(w, S.ty);
      else push(w, S.p);
    } else push(m[0], S.p);
  }
  if (!out.length) out.push({ t: " ", s: S.p });
  return out;
}
