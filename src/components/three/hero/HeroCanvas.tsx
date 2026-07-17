"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { HeroScene } from "./HeroScene";

type Props = {
  progress: number;
  reducedMotion?: boolean;
};

export default function HeroCanvas({ progress, reducedMotion }: Props) {
  return (
    <Canvas
      className="h-full w-full touch-none"
      dpr={[1, 1.75]}
      shadows
      camera={{ position: [0.15, 1.35, 4.2], fov: 42, near: 0.1, far: 40 }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      }}
    >
      <Suspense fallback={null}>
        <HeroScene progress={progress} reducedMotion={reducedMotion} />
      </Suspense>
    </Canvas>
  );
}
