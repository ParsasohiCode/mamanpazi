"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { sampleCamera } from "./heroSceneConfig";

type Props = {
  progress: number;
  reducedMotion?: boolean;
};

/**
 * Smooth camera path driven by hero scroll progress.
 * Uses damped position + lookAt so scroll is butter-smooth even when Lenis ticks unevenly.
 */
export function CameraRig({ progress, reducedMotion }: Props) {
  const { camera } = useThree();
  const lookTarget = useRef(new THREE.Vector3());
  const desiredPos = useRef(new THREE.Vector3());
  const desiredLook = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    const sample = sampleCamera(progress);
    desiredPos.current.copy(sample.position);
    desiredLook.current.copy(sample.lookAt);

    if (reducedMotion) {
      camera.position.copy(desiredPos.current);
      lookTarget.current.copy(desiredLook.current);
    } else {
      camera.position.x = THREE.MathUtils.damp(
        camera.position.x,
        desiredPos.current.x,
        4.5,
        delta,
      );
      camera.position.y = THREE.MathUtils.damp(
        camera.position.y,
        desiredPos.current.y,
        4.5,
        delta,
      );
      camera.position.z = THREE.MathUtils.damp(
        camera.position.z,
        desiredPos.current.z,
        4.5,
        delta,
      );

      lookTarget.current.x = THREE.MathUtils.damp(
        lookTarget.current.x,
        desiredLook.current.x,
        5,
        delta,
      );
      lookTarget.current.y = THREE.MathUtils.damp(
        lookTarget.current.y,
        desiredLook.current.y,
        5,
        delta,
      );
      lookTarget.current.z = THREE.MathUtils.damp(
        lookTarget.current.z,
        desiredLook.current.z,
        5,
        delta,
      );
    }

    camera.lookAt(lookTarget.current);

    if (camera instanceof THREE.PerspectiveCamera) {
      const nextFov = sample.fov;
      camera.fov = reducedMotion
        ? nextFov
        : THREE.MathUtils.damp(camera.fov, nextFov, 4, delta);
      camera.updateProjectionMatrix();
    }
  });

  return null;
}
