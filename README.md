# Shwetank Singh: Portfolio

**Live site: [shwetanksingh.vercel.app](https://shwetanksingh.vercel.app)**

Immersive personal portfolio: a scroll-driven WebGL scene (glass core, 3D type, curved project carousel) behind a React site.

Stack: **React 19 + Vite + TypeScript**, **React Router**, **Tailwind CSS v4**, **React Three Fiber + drei + postprocessing**, **Lenis** smooth scroll, **GSAP ScrollTrigger** and **Motion**.

The 3D scene is in `src/three/Scene.tsx`. It reads scroll progress of the home page sections (`hero`, `works-intro`, `works`) via `src/lib/scroll.ts`.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm test         # unit tests (Vitest)
```

## Make it yours

Nearly everything lives in [`src/data/profile.ts`](src/data/profile.ts): name, intro, stats, services, projects (with case studies), skills and experience.

- Resume: add `public/resume.pdf`
- Project screenshots: set `image` on a project (e.g. `/projects/docmind.jpg` in `public/`) and it replaces the generated art on the 3D card
- Photo: add `public/me.jpg` and swap the initials block in `src/pages/About.tsx`
- Contact form: get a free access key at https://web3forms.com using the email you want messages sent to. Copy `.env.example` to `.env` and paste it as `VITE_WEB3FORMS_KEY`. On Vercel, add the same variable under Settings → Environment Variables.
- Page title / social preview: `index.html`

## Deploy

Push to GitHub, then import the repo in **Vercel** or **Netlify** (framework: Vite). SPA routing is already configured (`vercel.json`, `public/_redirects`).
