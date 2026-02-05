# 7. PORTFOLIO DOWNLOAD ASSETS

## Resume download

- **Implementation:** `/resume` page with a primary CTA that links to `resumeUrl` (from `src/lib/site-config.ts`).
- **Add your PDF:** Place your resume at **`public/resume.pdf`** so the link `/resume.pdf` works.
- **External URL:** Set `resumeUrl` in `src/lib/site-config.ts` to a full URL (e.g. Google Drive or your own host).

## Favicon

- **File:** `public/favicon.svg`
- **Concept:** Minimal “M” + node accent in accent color (#38BDF8). Works at 16×16 to 512×512.
- **Usage:** Referenced in layout metadata as `icons: { icon: "/favicon.svg" }`.

## Color palette reference (Palette A — Deep Ocean)

| Role        | Hex       | Usage                    |
|------------|-----------|--------------------------|
| Primary    | `#0F172A` | Headers, dark sections   |
| Secondary  | `#1E293B` | Cards, panels            |
| Accent     | `#38BDF8` | Links, CTAs, highlights  |
| BG light   | `#F8FAFC` | Light mode background   |
| BG dark    | `#0F172A` | Dark mode background    |
| Text light | `#F1F5F9` | Text on dark             |
| Text dark  | `#0F172A` | Text on light            |

Tailwind: `primary`, `secondary`, `accent`, `bg-light`, `bg-dark` in `tailwind.config.ts` and CSS variables in `globals.css`.

## Font usage

- **Headings:** Plus Jakarta Sans (`font-display`)
- **Body:** Inter (`font-sans`)
- **Code:** JetBrains Mono (`font-mono`)

Loaded in `layout.tsx` via `next/font/google` and applied via CSS variables.

## Icons & assets

- **Icons:** [lucide-react](https://lucide.dev) — Mail, Phone, Linkedin, Menu, X, Sun, Moon, ArrowRight, FileDown, Award. Already used in components; add more from the same set for consistency.
- **Images:** Optional project images — add to `public/` (e.g. `public/projects/fraud-detection.png`) and reference in `site-config` or ProjectCard.
- **OG image:** For social sharing, add `public/og.png` (e.g. 1200×630) and set `metadata.openGraph.images` in layout or per-page metadata.
