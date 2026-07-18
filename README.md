# Mamanpazi

Online storefront for homemade Persian food and pantry ingredients, shipping across Canada. Bilingual (English / فارسی).

## Clone & run

```bash
git clone https://github.com/ParsasohiCode/mamanpazi2.git
cd mamanpazi2
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Optional: copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` (used for sitemap and Open Graph URLs).

## Tech stack

| Layer | Tools |
|--------|--------|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Motion | Framer Motion, Lenis |
| 3D | Three.js, React Three Fiber, Drei |
| State | Zustand |
| Forms | React Hook Form, Zod |

## Scripts

```bash
npm run dev        # development server
npm run build      # production build
npm start          # serve production build
npm run lint       # ESLint
npm run typecheck  # TypeScript check
```

## Deploy

Import the repo in [Vercel](https://vercel.com/new). Set `NEXT_PUBLIC_SITE_URL` to your production URL if you want correct sitemap/OG links. No database or external auth required for local/mock use.
