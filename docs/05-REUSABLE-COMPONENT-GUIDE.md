# 5. REUSABLE COMPONENT GUIDE

## Navbar

- **Role:** Sticky top nav, logo, links, Resume CTA, dark-mode toggle, mobile menu.
- **Props:** `links?: { href, label }[]`, `showResume?: boolean`, `theme?: 'light'|'dark'`, `onThemeToggle?: () => void`.
- **Variants:** Transparent (home hero) vs solid/blur (scroll). Mobile: hamburger → full-screen or dropdown.
- **Reuse:** Same component on every page; links from config.

---

## Footer

- **Role:** Sitemap links, contact snippet, social (LinkedIn, GitHub), copyright.
- **Props:** `links?: { href, label }[]`, `email?: string`, `linkedIn?: string`, `github?: string`, `copyright?: string`.
- **Variants:** 2-col (Links | Contact+Social) or 3-col. Same on all pages.

---

## Project Cards

- **Role:** Show one project: image, title, short description, tech tags, CTA.
- **Props:** `title`, `description`, `tech?: string[]`, `href?: string`, `image?: string`, `impact?: string[]`.
- **Variants:** Default (with image), compact (no image). Optional “featured” larger card.
- **Reuse:** Projects page, optional “Featured” on home.

---

## Skill Badges

- **Role:** Pill/chip for one skill (e.g. “Python”, “React”).
- **Props:** `name: string`, `variant?: 'default'|'accent'|'outline'`.
- **Variants:** Filled, outline, accent background. Group in flex wrap.
- **Reuse:** Skills page, project cards (tech tags).

---

## Experience Timeline

- **Role:** Vertical timeline: line + nodes, each node = date, role, org, bullets.
- **Props:** `items: { date, role, org, location?, bullets?: string[] }[]`, `showLine?: boolean`.
- **Variants:** Left date / right content, or alternating. Mobile: single column, line on left.
- **Reuse:** Experience page only (or “Latest role” on home).

---

## Testimonial Carousel / Grid

- **Role:** Show 1–3 testimonials; carousel or static grid.
- **Props:** `items: { quote, author, role }[]`, `layout?: 'carousel'|'grid'`.
- **Variants:** Carousel (arrows, dots, optional autoplay), grid (3-col). Mobile: 1 card or swipe.
- **Reuse:** Testimonials page, optional section on home.

---

## CTA Buttons

- **Role:** Primary and secondary actions.
- **Props:** `href?: string`, `children`, `variant?: 'primary'|'secondary'|'outline'|'ghost'`, `external?: boolean`, `onClick?: () => void`.
- **Variants:** Primary (filled), secondary (outline), ghost (text). Size: default, small, large.
- **Reuse:** Hero, cards, Resume page, Contact.

---

## Contact Form

- **Role:** Name, Email, Subject, Message, Submit. Client-side validation; optional server/API or mailto.
- **Props:** `onSubmit?: (data) => void`, `submitLabel?: string`, `disabled?: boolean`.
- **Validation:** Required fields, email format. Show inline errors or toast. Success: message or redirect.
- **UX:** Disable submit while sending; loading state. Accessible labels and ARIA.
- **Reuse:** Contact page only.

---

## Section Container

- **Role:** Consistent max-width and padding for sections.
- **Props:** `children`, `className?`, `id?`, `as?: 'section'|'div'`.
- **Reuse:** Every page for each major section.

---

## SEO / Layout

- **Head:** Title, description, OG tags, Twitter card per page (or layout).
- **Layout:** Navbar + children + Footer; optional background or gradient per page.
