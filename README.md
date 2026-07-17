# Mamanpazi

Storytelling-driven e-commerce for Iranian home-cooked food and pantry ingredients, shipping across Canada.

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS · Framer Motion · React Three Fiber + drei · Lenis · Zustand · Zod · React Hook Form

## Features

- Design tokens, bilingual EN/FA + RTL/LTR context
- Site shell (header, footer, Lenis, branded loader, toasts)
- Home page with scroll-driven 3D pantry hero + marketing sections
- Shop catalog, cart, mock checkout (localStorage / Zustand — no backend)
- Admin dashboard with mock auth (preview credentials in `adminAuthStore.ts`)

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Optional: copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` for correct sitemap/OG URLs in local previews.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm start` | Serve production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |

## Deploy to Vercel

1. Push this repo to GitHub (or connect your Git provider in Vercel).
2. In [Vercel](https://vercel.com/new), **Import** the repository.
3. Framework preset: **Next.js** (auto-detected). Build command: `npm run build`. Output: default.
4. Environment variable (optional but recommended):
   - `NEXT_PUBLIC_SITE_URL` — your production URL, e.g. `https://your-domain.vercel.app` (no trailing slash). Used for sitemap, Open Graph, and canonical metadata.
5. Deploy. No database, API keys, or auth provider required — shop, checkout, and admin run client-side with mock data.

**Admin preview login** (mock only, not secure): see `MOCK_PASSWORDS` in `src/stores/adminAuthStore.ts`.

## Scroll-driven hero (how it works)

The hero is a tall scroll track (~4.5 viewports) with a **sticky** full-screen R3F canvas. Lenis smooth-scrolls the page. Framer Motion `useScroll` reads progress through the track (0→1). A `CameraRig` damps the camera toward keyframed positions/lookAts defined in `heroSceneConfig.ts`. Each pantry object owns a progress window for focus + caption.

We intentionally **avoid** drei `ScrollControls` so Lenis isn’t fighting a nested scroll container. Swap procedural meshes for GLBs later via `modelPath` on each moment in the config.
