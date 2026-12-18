# abhay.si — portfolio

Live at **[abhay.si](https://abhay.si)**.

Personal developer portfolio in a "Sticker Terminal" style: a light paper background, chunky ink borders, hard shadows, sticker-like windows and a terminal you can actually type commands into.

> **Status:** the projects, stack and contact details are real. The roles in `src/data/experience.ts` (and their summary in `src/data/home.ts`) and `public/resume.pdf` are still **placeholders**.

## Pages

| Route | What's on it |
| --- | --- |
| `/` | Home: clickable terminal hero, shuffle-able stickers, project explorer, about and stack, career log, pinned GitHub repos, contact |
| `/work/[slug]` | One case study per project (`orbi`, `moon`, `talnex`, `vaani`, `talkative`, `autonomail`, `wayfarer`, `leyline`, `deskaway`): problem, my role, results, architecture, decisions |
| `/experience` | Career as a git graph; select a commit to read what I did in that role |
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
| `home.ts` | Home page sections: terminal, stickers, projects, about, career, pinned repos |
| `projects.ts` | Case studies for `/work/[slug]` |
| `screens.ts` | Sample run logs and stats shown in the project previews |
| `experience.ts` | Roles for `/experience` |

Some copy is still written directly in the page components. Replace `public/resume.pdf` with the real résumé.

## Project structure

```
src/
  app/            routes (home, work/[slug], experience) and the root layout
  components/     shared header, footer, window and reveal components, plus one folder per page
  data/           all page content
  hooks/          IST clock and copy-to-clipboard
  styles/         page-specific CSS (shared styles live in app/globals.css)
public/           résumé and static files
```

## Deploying

The site is fully static and is deployed at **https://abhay.si**. It deploys to [Vercel](https://vercel.com/new) with no environment variables: import the repository, then add `abhay.si` under **Settings → Domains** and point the DNS records Vercel shows at it.

The domain is set once in `src/data/profile.ts` (`profile.url`). It drives `metadataBase`, `/sitemap.xml` and `/robots.txt`.
