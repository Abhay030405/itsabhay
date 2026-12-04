# abhay.si — portfolio

Live at **[abhay.si](https://abhay.si)**.

Personal developer portfolio in a "Sticker Terminal" style: a light paper background, chunky ink borders, hard shadows, sticker-like windows and a terminal you can actually type commands into.

> **Status:** the layout and interactions are finished. Most of the content (projects, roles, pull requests, stats) is **placeholder data** until the real details are filled in.

## Pages

| Route | What's on it |
| --- | --- |
| `/` | Home: clickable terminal hero, shuffle-able stickers, project explorer, about and stack, career and open-source log, GitHub heatmap, contact |
| `/work/[slug]` | One case study per project (`ledgerly`, `patchwork`, `fathom`, `relay`, `atlas`, `tidepool`): problem, my role, results, architecture, decisions |
| `/experience` | Career as a git graph; select a commit to read what I did in that role |
| `/open-source` | Filterable list of upstream pull requests with diffs, projects I maintain, RFCs and talks |
| `/resume.pdf` | Résumé download |

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, static generation) with React 19 and TypeScript
- Tailwind CSS v4 for design tokens and responsive utilities
- [Motion](https://motion.dev) for the menu, stickers and reading-progress bar
- [Lenis](https://lenis.darkroom.engineering) for smooth, inertial page scrolling
- GSAP + ScrollTrigger for scroll reveals
- Fonts: Space Grotesk and JetBrains Mono via `next/font`

All animation respects `prefers-reduced-motion`.

## Getting started

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm start          # serve the production build
npm run lint       # ESLint
```

## Editing the content

Most content lives in typed data files under `src/data/`:

| File | Content |
| --- | --- |
| `profile.ts` | Name, handle, email, social links, résumé path, navigation |
| `home.ts` | Home page sections: terminal, stickers, projects, about, career, GitHub stats |
| `projects.ts` | Case studies for `/work/[slug]` |
| `experience.ts` | Roles for `/experience` |
| `open-source.ts` | Pull requests, maintained repos and RFCs for `/open-source` |

Some copy is still written directly in the page components. Replace `public/resume.pdf` with the real résumé.

## Project structure

```
src/
  app/            routes (home, work/[slug], experience, open-source) and the root layout
  components/     shared header, footer, window and reveal components, plus one folder per page
  data/           all page content
  hooks/          IST clock and copy-to-clipboard
  styles/         page-specific CSS (shared styles live in app/globals.css)
public/           résumé and static files
```

## Deploying

The site is fully static and is deployed at **https://abhay.si**. It deploys to [Vercel](https://vercel.com/new) with no environment variables: import the repository, then add `abhay.si` under **Settings → Domains** and point the DNS records Vercel shows at it.

The domain is set once in `src/data/profile.ts` (`profile.url`). It drives `metadataBase`, `/sitemap.xml` and `/robots.txt`.
