# 8. DEPLOYMENT GUIDE

## Vercel (recommended for Next.js)

1. **Push your code to GitHub** (create a repo and push the `mohan-portfolio` folder).

2. **Sign in to [Vercel](https://vercel.com)** and click **Add New Project**.

3. **Import** your GitHub repository. Vercel will detect Next.js automatically.

4. **Configure (optional):**
   - Root Directory: leave as `.` or set to `mohan-portfolio` if the repo root is the parent.
   - Build Command: `next build` (default).
   - Output Directory: `.next` (default).
   - Install Command: `npm install` (default).

5. **Deploy.** Click Deploy. Your site will be live at `https://your-project.vercel.app`.

6. **Custom domain:** In Project Settings → Domains, add your domain and follow DNS instructions.

**Commands (local):**
```bash
cd mohan-portfolio
npm install
npm run build
npm run start
```

---

## Netlify

1. **Push your code to GitHub.**

2. **Sign in to [Netlify](https://netlify.com)** and click **Add new site** → **Import an existing project** → **GitHub**.

3. **Build settings:**
   - Build command: `npm run build`
   - Publish directory: `.next` (for static export) **or** use Netlify’s Next.js runtime (no publish dir; leave as default if Netlify detects Next.js).
   - For **Next.js on Netlify**, use the official Next.js plugin so server/API routes work. If you only have static pages, you can use:
   - Build command: `npx next build && npx next export` (if you add `output: 'export'` in `next.config.js` for static export).
   - Publish directory: `out`

4. **Deploy.** Netlify will build and deploy.

**Static export (optional):** In `next.config.js` add `output: 'export'`, then:
- Build command: `npm run build`
- Publish directory: `out`

---

## GitHub Pages

GitHub Pages doesn’t run Node.js. You have two options:

### Option A: Static export and push `out/`

1. In `next.config.js` add:
   ```js
   const nextConfig = {
     output: 'export',
     basePath: '/your-repo-name', // e.g. '/mohan-portfolio'
     assetPrefix: '/your-repo-name/',
   };
   ```

2. Build and export:
   ```bash
   npm run build
   ```
   This creates an `out` folder with static HTML/CSS/JS.

3. Push the contents of `out` to a branch named `gh-pages` or to `main` in a repo named `username.github.io`.  
   Or use a GitHub Action to run `npm run build` and deploy the `out` folder to `gh-pages`.

### Option B: Use a GitHub Action to deploy to Vercel/Netlify

Push to GitHub and connect the repo to Vercel or Netlify (as above). No need for `basePath` unless you use a custom domain.

---

## Resume PDF

- Place your resume PDF at **`public/resume.pdf`** so the Resume page link works.
- If you host the PDF elsewhere, set `resumeUrl` in `src/lib/site-config.ts` to that URL.

---

## Environment / config

- No env vars are required for the current setup.
- For analytics or form backends, add env vars in your hosting dashboard (Vercel: Project → Settings → Environment Variables; Netlify: Site → Build & deploy → Environment).
