"use client";

import { ContactShadows, Environment, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { FoodDish3D, dishForCategory } from "@/components/three/FoodPlate";

type Props = {
  category: string;
  slug: string;
  accent: string;
  reducedMotion?: boolean;
};

function Scene({ category, slug, reducedMotion }: Props) {
  const dish = dishForCategory(category, slug);

  return (
    <>
      <color attach="background" args={["#F1E6D3"]} />
      <ambientLight intensity={0.55} color="#fff4e6" />
      <directionalLight
        castShadow
        position={[3.5, 5.5, 2.5]}
        intensity={1.4}
        color="#ffe9c5"
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <directionalLight position={[-2.5, 2, -2]} intensity={0.35} color="#9C3B2E" />
      <spotLight
        position={[0, 4, 1]}
        angle={0.45}
        penumbra={0.5}
        intensity={0.7}
        color="#E2A227"
      />
      <Environment preset="warehouse" environmentIntensity={0.35} />

      <group position={[0, -0.08, 0]}>
        <FoodDish3D dish={dish} reducedMotion={reducedMotion} focus={0.35} />
      </group>

      <ContactShadows
        position={[0, -0.32, 0]}
        opacity={0.5}
        scale={7}
        blur={2.2}
        far={3.5}
        color="#4A3B2A"
      />

      <OrbitControls
        makeDefault
        enablePan={false}
        minDistance={1.9}
        maxDistance={4.5}
        minPolarAngle={Math.PI / 4.5}
        maxPolarAngle={Math.PI / 1.85}
        enableDamping
        dampingFactor={0.05}
        autoRotate={!reducedMotion}
        autoRotateSpeed={0.7}
      />
    </>
  );
}

export default function ProductViewerCanvas(props: Props) {
  return (
    <Canvas
      className="h-full w-full touch-none"
      dpr={[1, 1.75]}
      shadows
      camera={{ position: [1.8, 1.55, 2.6], fov: 36, near: 0.1, far: 40 }}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
    >
      <Suspense fallback={null}>
        <Scene {...props} />
      </Suspense>
    </Canvas>
  );
}
