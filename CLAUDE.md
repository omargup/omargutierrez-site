# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server (http://localhost:3000)
npm run build    # Production build (uses Turbopack)
npm run lint     # ESLint (v9 flat config, next/core-web-vitals + next/typescript)
npm start        # Serve production build
```

## Architecture

Single-page scrolling portfolio built with **Next.js 16**, **React 19**, **Tailwind CSS v4**, and **TypeScript**.

### Data → Component flow

Static typed data in `src/data/*.ts` is imported directly by section components — no CMS, no API, no state management. To update site content, edit the data files.

```
src/data/*.ts  →  src/components/*.tsx  →  src/app/page.tsx (composes sections)
                                           src/app/layout.tsx (wraps with Navbar + Footer)
```

- `profile.ts` → Hero, Contact
- `education.ts`, `experience.ts` → About
- `projects.ts` → Projects (filtered by `category: 'research' | 'creative'`)
- `publications.ts` → Publications (author name auto-bolded via string split)
- `teaching.ts` → Teaching

### Key conventions

- **Path alias:** `@/*` maps to `./src/*`
- **Font:** DM Sans via `next/font/google`, set as CSS variable `--font-dm-sans`
- **Colors:** Custom CSS variables in `globals.css` — `foreground`, `surface`, `border`, `text-secondary`, `text-muted`. Monochrome palette, no accent colors.
- **Layout:** `max-w-4xl mx-auto px-6` container, `py-20 md:py-28` section spacing
- **Responsiveness:** Single `md:` breakpoint (768px). Mobile-first.
- **Accessibility:** All interactive elements must have `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-400 rounded-sm`. Use stable keys (not array indices). Include aria-labels on non-obvious links/buttons.
- **Navbar** (`'use client'`): Only client component. Uses `IntersectionObserver` for active section tracking.
- **Hero:** Centered full-viewport layout inspired by ollama.com. Photo placeholder currently uses initials; replace with `next/image` when headshot is added.

## Project Status

**Phases 1–4 complete.** Site is built, linted, and running without errors. GitHub repo: https://github.com/omargup/omargutierrez-site

### Remaining TODOs

- [ ] Replace placeholder data in `src/data/*.ts` with real content
- [ ] Add headshot to `public/images/headshot.jpg` and switch Hero to `next/image`
- [ ] Add CV PDF to `public/files/cv.pdf`
- [ ] Responsive testing in browser devtools (375px, 768px, 1440px)
- [ ] Lighthouse audit (aim 95+ across all categories)
- [ ] Verify all external links work
- [ ] Connect to Vercel + add custom domain
