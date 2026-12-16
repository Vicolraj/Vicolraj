# Portfolio site

This repo is both my GitHub profile README (`README.md`) and the source of
[vicolraj.vercel.app](https://vicolraj.vercel.app). This file explains the site.

One site, four roles. Each role has its own link, so the right one can go to each recruiter:

| Role | Link |
| --- | --- |
| Fullstack (default) | https://vicolraj.vercel.app/ |
| Frontend | https://vicolraj.vercel.app/frontend |
| Backend | https://vicolraj.vercel.app/backend |
| Technical PM | https://vicolraj.vercel.app/pm |

Add `/work` or `/about` after any of them, for example `/backend/work`.

## Editing

- **All the words** are in `src/content.ts`: roles, projects, experience, services and the About page.
- **Gaps** are written as `[TO FILL: ...]`. On the live site anything that is still a gap is hidden.
  Run `npm run dev:draft` to see every gap highlighted in yellow.
- **Photo:** save a photo as `src/assets/me.jpg`. It shows on the 3D pass card and the About page.
- **Casual photos:** put them in `src/assets/reels/`. The "Off the clock" strip appears once there is at least one.
- **CVs:** export each CV as PDF and save it as `src/assets/cv/frontend.pdf`, `fullstack.pdf`,
  `backend.pdf` or `pm.pdf`. The CV button for a role appears once its file is there; until then
  the button opens an email instead.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run dev:draft  # same, with the gaps highlighted
npm run build      # production build in dist/
```

Vercel builds it automatically (framework preset: Vite). `vercel.json` sends `/frontend`, `/backend/work`
and the rest to the app.

## What's inside

- React 19, TypeScript and Vite
- Fonts: Quicksand (text) and Bitcount Grid Double (logo, numbers, stack band, page titles)
- The hanging ID card is the [Lanyard](https://reactbits.dev) component from React Bits (three.js).
  Its faces are drawn per role in `src/components/HeroCard.tsx`.
- Lenis for smooth scrolling, GSAP ScrollTrigger for the project reveals, the stack band and the
  pinned process section, Framer Motion for page transitions, the role switch and the accordion,
  and anime.js for the greeting, the counters, the closing headline and the pixel-morph hover on Bitcount text
- Everything respects the reduced-motion setting
