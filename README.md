# Mohan Sai Teja Chebrolu — Portfolio

Production-ready portfolio built with **Next.js 14**, **Tailwind CSS**, and **Framer Motion**. Dark mode, responsive layout, and SEO meta tags included.

## Quick start

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build & run

```bash
npm run build
npm run start
```

## Project structure

```
mohan-portfolio/
├── docs/                    # Branding, sitemap, copy, UI plan, deployment
├── public/
│   └── favicon.svg
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── about/
│   │   ├── certifications/
│   │   ├── contact/
│   │   ├── experience/
│   │   ├── projects/
│   │   ├── research/
│   │   ├── resume/
│   │   ├── skills/
│   │   ├── testimonials/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/          # Reusable UI
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── CTAButton.tsx
│   │   ├── SkillBadge.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── ExperienceTimeline.tsx
│   │   ├── TestimonialCard.tsx
│   │   ├── Section.tsx
│   │   └── ContactForm.tsx
│   └── lib/
│       ├── site-config.ts   # Content, links, skills, projects
│       └── utils.ts
├── tailwind.config.ts
├── next.config.js
└── package.json
```

## Resume PDF

Place your resume at **`public/resume.pdf`** so the Resume page download link works.  
To use an external URL, set `resumeUrl` in `src/lib/site-config.ts`.

## Customization

- **Content:** Edit `src/lib/site-config.ts` for name, tagline, links, skills, projects, experience, certifications, testimonials.
- **Branding:** See `docs/01-BRANDING-SETUP.md` for taglines, color palettes, and typography.
- **Copy:** See `docs/03-FULL-WEBSITE-COPY.md` for all page copy.

## Deployment

See **`docs/06-DEPLOYMENT-GUIDE.md`** for:

- **Vercel** (recommended)
- **Netlify**
- **GitHub Pages** (static export)

## Tech stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- next-themes (dark mode)
- Framer Motion (animations)
- Google Fonts: Inter, Plus Jakarta Sans, JetBrains Mono

## License

Private use. Replace with your own content and deploy.
