# Mamanpazi

Storytelling-driven e-commerce for Iranian home-cooked food and pantry ingredients, shipping across Canada.

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS · Framer Motion · React Three Fiber + drei · Lenis · Zustand · Zod · React Hook Form

## Phase 1 (this repo so far)

- Design tokens, bilingual EN/FA + RTL/LTR context
- Site shell (header, footer, Lenis, branded loader, toasts)
- Home page with scroll-driven 3D pantry hero + marketing sections

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scroll-driven hero (how it works)

The hero is a tall scroll track (~4.5 viewports) with a **sticky** full-screen R3F canvas. Lenis smooth-scrolls the page. Framer Motion `useScroll` reads progress through the track (0→1). A `CameraRig` damps the camera toward keyframed positions/lookAts defined in `heroSceneConfig.ts`. Each pantry object owns a progress window for focus + caption.

We intentionally **avoid** drei `ScrollControls` so Lenis isn’t fighting a nested scroll container. Swap procedural meshes for GLBs later via `modelPath` on each moment in the config.
