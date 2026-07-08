# Alok — Civil Engineering Portfolio

A production-ready portfolio site built for a CERN Technical Studentship (Civil Engineering) application.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Framer Motion (subtle, purposeful motion only)
- Lucide Icons

## Design system

- **Palette:** white, dark navy (`#0B1F3A`), graphite greys, black, one muted steel-blue accent (`#2B5AA0`). No gradients, no neon, no glassmorphism.
- **Type:** Space Grotesk (display), IBM Plex Sans (body), IBM Plex Mono (technical labels/captions — used for the recurring "engineering drawing annotation" motif: eyebrows, coordinate tags, sheet numbers).
- **Signature motif:** every section is framed like a sheet in a set of engineering drawings — sheet numbers ("SHEET 04 / PROJECTS"), crosshair registration marks, hairline rules, and a blueprint grid in the hero — rather than decorative illustration.
- **Skill display:** a ten-tick technical scale instead of a percentage progress bar, per the brief.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Adding your resume

Drop a file named `resume.pdf` into `public/resume/` — this powers both the inline PDF preview and the "Download CV" button in the Resume section.

## Project structure

```
app/
  layout.tsx        — fonts, SEO metadata, OpenGraph, JSON-LD structured data
  page.tsx           — composes all sections
  globals.css         — design tokens, blueprint/crosshair/eyebrow utilities
  sitemap.ts / robots.ts
components/
  Navbar, Hero, About, Competencies, Skills, SkillGauge,
  Projects, ProjectCard, Experience, Education, Research,
  Certifications, Publications, Resume, Contact, Footer,
  ThemeProvider, ScrollProgress, Loader, SectionHeading
lib/
  data.ts    — all site content in one place (edit this to update copy)
  types.ts   — shared TypeScript interfaces
public/
  resume/    — place resume.pdf here
```

## Editing content

All copy — name, projects, skills, timeline, certifications, etc. — lives in `lib/data.ts`. Update that file to change site content without touching components.

## Notes on production readiness

- Dark mode persists via `localStorage` and respects `prefers-color-scheme`.
- `prefers-reduced-motion` is respected globally.
- The contact form is client-side only; wire the `handleSubmit` function in `components/Contact.tsx` to an API route or a form service (Formspree, Resend, etc.) before going live.
- Replace the Unsplash placeholder images (`Hero.tsx`, `ProjectCard.tsx`, `Experience.tsx`) with your own photography/diagrams before launch, and update `siteUrl` and `og-image.jpg` in `app/layout.tsx`.
- Update `metadataBase`/`siteUrl` once you have your production domain, and add a real `public/og-image.jpg` (1200×630) and `public/favicon.ico`.
