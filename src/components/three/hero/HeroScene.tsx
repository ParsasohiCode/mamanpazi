"use client";

import { ContactShadows, Environment, Float } from "@react-three/drei";
import { CameraRig } from "./CameraRig";
import { HERO_MOMENTS } from "./heroSceneConfig";
import { HeroObject } from "./ProceduralModels";

type Props = {
  progress: number;
  reducedMotion?: boolean;
};

export function HeroScene({ progress, reducedMotion }: Props) {
  return (
    <>
      <color attach="background" args={["#F1E6D3"]} />
      <fog attach="fog" args={["#F1E6D3", 7, 16]} />

      <ambientLight intensity={0.55} color="#fff4e6" />
      <directionalLight
        castShadow
        position={[4, 7, 3]}
        intensity={1.35}
        color="#ffe9c5"
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <directionalLight position={[-4, 2, -2]} intensity={0.4} color="#9C3B2E" />
      <spotLight
        position={[0, 5, 2]}
        angle={0.5}
        penumbra={0.6}
        intensity={0.6}
        color="#E2A227"
        castShadow
      />

      <Environment preset="warehouse" environmentIntensity={0.4} />

      <CameraRig progress={progress} reducedMotion={reducedMotion} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <circleGeometry args={[4.5, 64]} />
        <meshStandardMaterial color="#e4d4bb" roughness={0.92} />
      </mesh>

      {HERO_MOMENTS.map((moment) =>
        reducedMotion ? (
          <HeroObject
            key={moment.id}
            moment={moment}
            progress={progress}
            reducedMotion
          />
        ) : (
          <Float
            key={moment.id}
            speed={0.85}
            rotationIntensity={0.06}
            floatIntensity={0.12}
          >
            <HeroObject moment={moment} progress={progress} />
          </Float>
        ),
      )}

      <ContactShadows
        position={[0, 0.001, 0]}
        opacity={0.55}
        scale={12}
        blur={2.4}
        far={5}
        color="#4A3B2A"
      />
    </>
  );
}
