import type { Locale } from "@/lib/i18n/translations";
import type { FoodDishId } from "@/components/three/FoodPlate";
import * as THREE from "three";

/**
 * Scroll-driven hero: sticky canvas + Lenis progress → CameraRig keyframes.
 * Moments show real food on ceramic plates (photo textures). Swap texturePath
 * or later modelPath for GLBs without changing the camera wiring.
 */

export type HeroCategoryId = "rice" | "ghormeh" | "chicken" | "herbs";

export type HeroCameraKeyframe = {
  at: number;
  position: [number, number, number];
  lookAt: [number, number, number];
  fov?: number;
};

export type HeroMoment = {
  id: HeroCategoryId;
  range: [number, number];
  position: [number, number, number];
  dish: FoodDishId;
  /** Optional future GLB */
  modelPath?: string;
  accent: string;
};

export const HERO_SCROLL_PAGES = 4.5;

export const HERO_CAMERA_KEYFRAMES: HeroCameraKeyframe[] = [
  {
    at: 0,
    position: [0.15, 1.45, 4.3],
    lookAt: [0, 0.35, 0],
    fov: 42,
  },
  {
    at: 0.18,
    position: [-0.9, 1.2, 2.4],
    lookAt: [-1.35, 0.25, 0.1],
    fov: 38,
  },
  {
    at: 0.4,
    position: [0.5, 1.5, 2.5],
    lookAt: [0.15, 0.2, -0.15],
    fov: 36,
  },
  {
    at: 0.62,
    position: [1.5, 1.15, 2.25],
    lookAt: [1.2, 0.2, 0.1],
    fov: 38,
  },
  {
    at: 0.82,
    position: [-0.3, 1.35, 2.5],
    lookAt: [-0.15, 0.25, -0.9],
    fov: 37,
  },
  {
    at: 1,
    position: [0.2, 2.2, 5.5],
    lookAt: [0, 0.25, 0],
    fov: 44,
  },
];

export const HERO_MOMENTS: HeroMoment[] = [
  {
    id: "rice",
    range: [0.08, 0.28],
    position: [-1.35, 0, 0.1],
    dish: "jeweledRice",
    modelPath: "/models/jeweled-rice.glb",
    accent: "#E2A227",
  },
  {
    id: "ghormeh",
    range: [0.3, 0.5],
    position: [0.15, 0, -0.15],
    dish: "ghormehSabzi",
    modelPath: "/models/ghormeh-sabzi.glb",
    accent: "#7C8B5E",
  },
  {
    id: "chicken",
    range: [0.52, 0.72],
    position: [1.2, 0, 0.12],
    dish: "saffronChicken",
    modelPath: "/models/saffron-chicken.glb",
    accent: "#9C3B2E",
  },
  {
    id: "herbs",
    range: [0.74, 0.94],
    position: [-0.2, 0, -0.95],
    dish: "herbKitchen",
    modelPath: "/models/herb-kitchen.glb",
    accent: "#4A3B2A",
  },
];

export function sampleCamera(
  progress: number,
  keyframes: HeroCameraKeyframe[] = HERO_CAMERA_KEYFRAMES,
) {
  const p = THREE.MathUtils.clamp(progress, 0, 1);
  let i = 0;
  while (i < keyframes.length - 1 && keyframes[i + 1].at < p) i += 1;

  const a = keyframes[i];
  const b = keyframes[Math.min(i + 1, keyframes.length - 1)];
  const span = Math.max(b.at - a.at, 1e-6);
  const t = THREE.MathUtils.smoothstep((p - a.at) / span, 0, 1);

  const position = new THREE.Vector3(
    THREE.MathUtils.lerp(a.position[0], b.position[0], t),
    THREE.MathUtils.lerp(a.position[1], b.position[1], t),
    THREE.MathUtils.lerp(a.position[2], b.position[2], t),
  );
  const lookAt = new THREE.Vector3(
    THREE.MathUtils.lerp(a.lookAt[0], b.lookAt[0], t),
    THREE.MathUtils.lerp(a.lookAt[1], b.lookAt[1], t),
    THREE.MathUtils.lerp(a.lookAt[2], b.lookAt[2], t),
  );
  const fov = THREE.MathUtils.lerp(a.fov ?? 42, b.fov ?? 42, t);

  return { position, lookAt, fov };
}

export function focusAmount(progress: number, range: [number, number]) {
  const [start, end] = range;
  const mid = (start + end) / 2;
  const half = (end - start) / 2;
  if (half <= 0) return 0;
  const dist = Math.abs(progress - mid);
  return THREE.MathUtils.clamp(1 - dist / half, 0, 1);
}

export function activeMomentId(progress: number): HeroCategoryId | null {
  const hit = HERO_MOMENTS.find(
    (m) => progress >= m.range[0] && progress < m.range[1],
  );
  return hit?.id ?? null;
}

export type CaptionCopy = { title: string; body: string };

export function momentCaption(
  id: HeroCategoryId,
  locale: Locale,
  dict: {
    hero: {
      moments: Record<HeroCategoryId, CaptionCopy>;
    };
  },
): CaptionCopy {
  void locale;
  return dict.hero.moments[id];
}
