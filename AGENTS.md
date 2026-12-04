<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Always push changes to GitHub

Remote: https://github.com/Abhay030405/itsabhay (branch `main`).

Whenever you change anything in this project, commit it and push it to GitHub before you finish the task. This is a standing instruction from the owner; you do not need to ask each time.

1. Before committing, make sure `npx tsc --noEmit`, `npm run lint` and `npm run build` pass. If one fails, fix it first; if you can't, say so and don't push broken code.
2. Commit only the files you changed, with a clear message describing what changed and why. Never commit secrets (`.env*`, keys, tokens).
3. Push to `main` with `git push`.
4. Tell the owner what was pushed (the commit message or a summary).

Do not force-push or rewrite history that is already on GitHub.

## Use relative units, never px

The owner wants every size in relative units so the site scales with the visitor's browser font-size setting.

- Write lengths as `rem` (1rem = 16px at the default size): `fontSize: "0.875rem"`, `padding: "1rem 1.5rem"`, `border: "0.1875rem solid #121212"`. In CSS files, use `rem`; in media queries, use `em`.
- Don't write bare numbers for lengths in React `style` objects: React turns `fontSize: 14` into `14px`.
- For sizes computed at runtime, use `rem()` from `src/lib/rem.ts`: `width: rem(size)`, `<svg width={rem(18)}>`.
- Tailwind arbitrary values use rem too: `h-[4.75rem]`, not `h-[76px]`.
- `%`, `vw`/`vh`, `em`, `fr` and unitless values are fine where they fit.
- Exceptions: the generated images (`opengraph-image.tsx`, `icon.tsx`, `apple-icon.tsx`) are fixed-size PNGs and stay in px, and Motion/GSAP `x`/`y` animation offsets stay as numbers.
