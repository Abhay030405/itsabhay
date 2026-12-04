/** Shared dummy profile data. Replace with real details later. */
export const profile = {
  name: "Abhay Agarwal",
  firstName: "Abhay",
  lastName: "Agarwal",
  handle: "abhay.si",
  /** Production domain. Used for canonical URLs, the sitemap and robots.txt. */
  url: "https://abhay.si",
  /** Real public profiles that belong to Abhay. Google uses these (JSON-LD sameAs) to tie the site to the person. */
  sameAs: ["https://github.com/Abhay030405", "https://www.linkedin.com/in/abhay-agarwal-mnnit"],
  role: "AI Engineer",
  city: "Bengaluru",
  cityCode: "BLR",
  timezone: "IST (UTC+5:30)",
  status: "open to work · Jan 2027",
  statusLong: "Available for full-time roles from Jan 2027",
  oneLiner: "I build AI agents that act in the real world — voice, browser, coding and RAG — and make them safe to trust.",
  email: "itsabhay@abhay.si",
  resume: { href: "/resume.pdf", label: "Download résumé (PDF)" },
  links: {
    github: "https://github.com/Abhay030405",
    linkedin: "https://www.linkedin.com/in/abhay-agarwal-mnnit",
  },
} as const;

/** Primary navigation — identical on every page. */
export const navLinks = [
  { label: "Work", href: "/#work", n: "01" },
  { label: "About", href: "/#about", n: "02" },
  { label: "Experience", href: "/experience", n: "03" },
  { label: "Open source", href: "/open-source", n: "04" },
  { label: "GitHub", href: "/#github", n: "05" },
  { label: "Résumé", href: "/resume.pdf", n: "06" },
] as const;

/** Case-study slugs — /work/[slug]. Keep in this order. */
export const projectSlugs = ["orbi", "moon", "talnex", "vaani", "talkative", "autonomail", "wayfarer", "leyline", "deskaway"] as const;
export type ProjectSlug = (typeof projectSlugs)[number];
