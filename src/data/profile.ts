const links = {
  github: "https://github.com/Abhay030405",
  codeforces: "https://codeforces.com/profile/absolutabhay",
  leetcode: "https://leetcode.com/u/absolutabhay/",
  kaggle: "https://www.kaggle.com/abhayondata",
  linkedin: "https://www.linkedin.com/in/abhay-agarwal-mnnit",
} as const;

/** Shared profile data: name, links and navigation. */
export const profile = {
  name: "Abhay Agarwal",
  firstName: "Abhay",
  lastName: "Agarwal",
  handle: "abhay.si",
  /** Production domain. Used for canonical URLs, the sitemap and robots.txt. */
  url: "https://abhay.si",
  /** Real public profiles that belong to Abhay. Google uses these (JSON-LD sameAs) to tie the site to the person. */
  sameAs: Object.values(links),
  role: "Software Engineer",
  location: "India · Remote",
  timezone: "IST (UTC+5:30)",
  status: "internships · full-time",
  statusLong: "Open to internships and full-time roles",
  oneLiner: "I build AI agents that act in the real world — voice, browser, coding and RAG — and make them safe to trust.",
  email: "itsabhay@abhay.si",
  links,
} as const;

/** Primary navigation — identical on every page. */
export const navLinks = [
  { label: "About", href: "/#about", n: "01" },
  { label: "Experience", href: "/#experience", n: "02" },
  { label: "Work", href: "/#work", n: "03" },
] as const;

/** Case-study slugs — /work/[slug]. Keep in this order. */
export const projectSlugs = ["bimaaudit", "orbi", "moon", "talnex", "vaani", "talkative", "autonomail", "wayfarer", "leyline", "deskaway"] as const;
export type ProjectSlug = (typeof projectSlugs)[number];
