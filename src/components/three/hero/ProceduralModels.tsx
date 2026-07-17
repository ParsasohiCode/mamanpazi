"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { FoodDish3D } from "@/components/three/FoodPlate";
import type { HeroMoment } from "./heroSceneConfig";
import { focusAmount } from "./heroSceneConfig";

type Props = {
  moment: HeroMoment;
  progress: number;
  reducedMotion?: boolean;
};

export function HeroObject({ moment, progress, reducedMotion }: Props) {
  const group = useRef<THREE.Group>(null);
  const focus = focusAmount(progress, moment.range);

  useFrame((_, delta) => {
    if (!group.current) return;
    const target = 1 + focus * 0.16;
    const s = THREE.MathUtils.damp(group.current.scale.x, target, 6, delta);
    group.current.scale.setScalar(s);
  });

  return (
    <group ref={group} position={moment.position}>
      <FoodDish3D
        dish={moment.dish}
        focus={focus}
        reducedMotion={reducedMotion}
      />
      <pointLight
        position={[0.4, 1.2, 0.5]}
        intensity={0.45 + focus * 1.3}
        color={moment.accent}
        distance={4.5}
      />
    </group>
  );
}
