# 4. UI / UX LAYOUT PLAN

## Global

- **Navbar:** Sticky top, glass/blur on scroll, logo left, nav links center/right, CTA “Resume” right, hamburger on mobile.
- **Footer:** 2–3 columns (Links, Contact, Social), copyright bottom. Dark background, light text.
- **Spacing:** Section padding `py-16` or `py-20`, container `max-w-6xl mx-auto px-6`.
- **Dark mode:** Toggle in navbar; `class` strategy; primary/secondary/background swap per palette.

---

## HOME

- **Hero:** Full-viewport min-height, centered headline + subheadline + 2 CTAs. Optional subtle gradient or grid background. Framer: fade-in-up for text, stagger CTAs.
- **What I Do:** 2-column (text left, optional visual right) or single column. Cards optional. Fade-in on scroll.
- **Grid:** 12-col; cards 4-col on desktop, 2 on tablet, 1 on mobile.
- **Animations:** Hero 0.3–0.5s ease-out; section 0.4s when in view (IntersectionObserver or Framer `whileInView`).
- **Mobile:** Stack; CTAs full-width or side-by-side; reduce font sizes.
- **Dark:** Same layout; swap to dark palette.

---

## ABOUT

- **Hero:** Short heading + 1–2 sentence intro.
- **Layout:** Prose block (bio) then “What Drives Me” with 2–4 short bullets or cards.
- **Grid:** Single column or 2-col for “drives” items.
- **Animations:** Fade-in per section on scroll.
- **Mobile:** Single column, comfortable line length.
- **Dark:** Background and card surfaces from palette.

---

## SKILLS

- **Hero:** Heading + subheading.
- **Layout:** Grouped skill sections (Programming, Frameworks, Database & Cloud, Tools). Each group = heading + flex wrap of badges/chips.
- **Cards:** Optional: each group in a card. Badges: pill style, accent border or background.
- **Animations:** Groups or badges fade-in/stagger on scroll (0.05s delay per badge).
- **Mobile:** Badges wrap; possibly 2 columns for group layout.
- **Dark:** Badge contrast adjusted.

---

## PROJECTS

- **Hero:** Title + short subheading.
- **Layout:** Grid of project cards (2-col desktop, 1-col mobile). Each card: image/placeholder, title, 1–2 line description, tech tags, “View details” link.
- **Cards:** Rounded, shadow, hover lift + shadow increase. Optional hover accent border.
- **Animations:** Cards fade-in-up on scroll with stagger (0.1s).
- **Mobile:** Full-width cards, stacked.
- **Dark:** Card bg and border from palette.

---

## EXPERIENCE

- **Hero:** “Experience” + subheading.
- **Layout:** Vertical timeline: line down center, nodes per role. Left/right or stacked blocks (date, role, org, bullets).
- **Cards:** Each role in a card or bordered block. Date prominent.
- **Animations:** Timeline items fade-in/slide from side on scroll.
- **Mobile:** Single column, line left or no line; blocks full width.
- **Dark:** Line and node colors from palette.

---

## RESUME

- **Layout:** Centered: heading, 1 paragraph, single prominent “Download Resume (PDF)” button. Optional small preview or icon.
- **Animations:** Simple fade-in.
- **Mobile:** Same; button full-width or centered.
- **Dark:** Same structure.

---

## CONTACT

- **Layout:** 2-col: form left (Name, Email, Subject, Message + Send), contact info right (email, phone, LinkedIn). Or stack on mobile.
- **Form:** Labels above, rounded inputs, primary CTA button. Validation: required fields, email format; inline or toast errors.
- **Animations:** Form and info block fade-in.
- **Mobile:** Form full width, then contact block.
- **Dark:** Input and button styles from palette.

---

## TESTIMONIALS

- **Layout:** Carousel or 3-column grid. Each item: quote, author line (name, role).
- **Cards:** Light border or shadow; optional avatar placeholder.
- **Animations:** Carousel slide or cards fade-in. Optional autoplay with pause on hover.
- **Mobile:** Single card or swipe carousel.
- **Dark:** Card background and text contrast.

---

## RESEARCH

- **Layout:** Heading then 1–2 blocks: Publication (title, venue, summary), Current research (title, context, summary). Optional link to Projects.
- **Animations:** Blocks fade-in on scroll.
- **Mobile:** Single column.
- **Dark:** Same as About.

---

## CERTIFICATIONS

- **Layout:** Grid of cert cards (3-col desktop, 2 tablet, 1 mobile). Each: title, issuer, short description.
- **Cards:** Same as project cards; no image or use badge/icon.
- **Animations:** Stagger fade-in.
- **Mobile:** Single column.
- **Dark:** Card style from palette.

---

## Micro-interactions & hover

- **Links:** Underline on hover or color change.
- **Buttons:** Slight scale (1.02) or brightness; transition 0.2s.
- **Cards:** `translateY(-2px)` + shadow; transition 0.2s.
- **Badges:** Light background or border on hover.
- **Nav:** Active link underline or bold.
