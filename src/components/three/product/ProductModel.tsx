"use client";

import { useMemo } from "react";
import { Float } from "@react-three/drei";

type Props = {
  category: string;
  accent: string;
  reducedMotion?: boolean;
};

function SaffronJar({ accent }: { accent: string }) {
  return (
    <group>
      <mesh position={[0, 0.42, 0]} castShadow>
        <cylinderGeometry args={[0.28, 0.32, 0.72, 32]} />
        <meshPhysicalMaterial
          color="#f7e7c4"
          transmission={0.55}
          thickness={0.4}
          roughness={0.15}
          metalness={0.05}
          transparent
          opacity={0.92}
        />
      </mesh>
      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.22, 0.24, 0.28, 24]} />
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={0.25}
          roughness={0.65}
        />
      </mesh>
      <mesh position={[0, 0.82, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.1, 32]} />
        <meshStandardMaterial color="#4A3B2A" roughness={0.45} metalness={0.2} />
      </mesh>
    </group>
  );
}

function RiceBowl({ accent }: { accent: string }) {
  const grains = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => {
        const a = (i / 24) * Math.PI * 2;
        const r = 0.12 + (i % 5) * 0.05;
        return {
          key: i,
          position: [
            Math.cos(a) * r,
            0.38 + (i % 3) * 0.03,
            Math.sin(a) * r,
          ] as [number, number, number],
          color: i % 4 === 0 ? "#9C3B2E" : i % 3 === 0 ? "#7C8B5E" : "#F1E6D3",
          scale: 0.04 + (i % 3) * 0.01,
        };
      }),
    [],
  );

  return (
    <group>
      <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.55, 0.42, 0.28, 48]} />
        <meshStandardMaterial color={accent} roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.34, 0]}>
        <sphereGeometry args={[0.48, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.45]} />
        <meshStandardMaterial color="#f4ebe0" roughness={0.7} />
      </mesh>
      {grains.map((g) => (
        <mesh key={g.key} position={g.position} castShadow>
          <sphereGeometry args={[g.scale, 8, 8]} />
          <meshStandardMaterial color={g.color} roughness={0.55} />
        </mesh>
      ))}
    </group>
  );
}

function SpiceCluster({ accent }: { accent: string }) {
  return (
    <group>
      <mesh position={[0, 0.38, 0]} castShadow>
        <cylinderGeometry args={[0.26, 0.3, 0.7, 32]} />
        <meshPhysicalMaterial
          color="#efe2cb"
          transmission={0.4}
          roughness={0.2}
          thickness={0.35}
          transparent
          opacity={0.95}
        />
      </mesh>
      <mesh position={[0, 0.28, 0]}>
        <cylinderGeometry args={[0.2, 0.22, 0.42, 24]} />
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={0.2}
          roughness={0.7}
        />
      </mesh>
      <mesh position={[0, 0.78, 0]} castShadow>
        <cylinderGeometry args={[0.28, 0.28, 0.12, 32]} />
        <meshStandardMaterial color="#9C3B2E" roughness={0.45} metalness={0.15} />
      </mesh>
    </group>
  );
}

function DriedLimes({ accent }: { accent: string }) {
  const limes = [
    [0, 0.22, 0],
    [-0.28, 0.18, 0.12],
    [0.26, 0.2, 0.1],
    [0.05, 0.32, -0.22],
  ] as [number, number, number][];

  return (
    <group>
      <mesh position={[0, 0.04, 0]} receiveShadow>
        <cylinderGeometry args={[0.55, 0.55, 0.04, 32]} />
        <meshStandardMaterial color="#cbb89a" roughness={0.8} />
      </mesh>
      {limes.map((pos, i) => (
        <mesh key={i} position={pos} castShadow rotation={[0.2 * i, 0.4 * i, 0.1]}>
          <sphereGeometry args={[0.18 + (i % 2) * 0.03, 24, 24]} />
          <meshStandardMaterial color={i % 2 === 0 ? accent : "#6a5240"} roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
}

function SweetBox({ accent }: { accent: string }) {
  return (
    <group>
      <mesh position={[0, 0.18, 0]} castShadow>
        <boxGeometry args={[0.9, 0.28, 0.65]} />
        <meshStandardMaterial color={accent} roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.36, 0]} castShadow>
        <boxGeometry args={[0.92, 0.08, 0.67]} />
        <meshStandardMaterial color="#F1E6D3" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.42, 0]}>
        <boxGeometry args={[0.35, 0.04, 0.2]} />
        <meshStandardMaterial color="#9C3B2E" roughness={0.4} />
      </mesh>
    </group>
  );
}

function PantryBottle({ accent }: { accent: string }) {
  return (
    <group>
      <mesh position={[0, 0.45, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.26, 0.85, 32]} />
        <meshPhysicalMaterial
          color="#e8dcc8"
          transmission={0.5}
          roughness={0.15}
          thickness={0.3}
          transparent
          opacity={0.9}
        />
      </mesh>
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.18, 0.2, 0.5, 24]} />
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={0.15}
          roughness={0.55}
        />
      </mesh>
      <mesh position={[0, 0.92, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.14, 0.16, 24]} />
        <meshStandardMaterial color="#4A3B2A" roughness={0.4} />
      </mesh>
    </group>
  );
}

function pickModel(category: string) {
  switch (category) {
    case "saffron":
      return SaffronJar;
    case "rice":
      return RiceBowl;
    case "sweets":
      return SweetBox;
    case "pantry":
      return PantryBottle;
    case "limoo":
      return DriedLimes;
    case "spices":
    default:
      return SpiceCluster;
  }
}

/**
 * Config-style mapper: category → procedural mesh.
 * Swap for `useGLTF(product.modelPath)` later without changing the canvas shell.
 */
export function ProductModel({ category, accent, reducedMotion }: Props) {
  const Model = pickModel(category);
  const content = <Model accent={accent} />;

  if (reducedMotion) {
    return <group position={[0, -0.15, 0]}>{content}</group>;
  }

  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.35}>
      <group position={[0, -0.15, 0]}>{content}</group>
    </Float>
  );
}

export function ProductModelForProduct({
  category,
  slug,
  accent,
  reducedMotion,
}: Props & { slug: string }) {
  const kind = slug.includes("limoo") ? "limoo" : category;
  const Model = kind === "limoo" ? DriedLimes : pickModel(kind);
  const content = <Model accent={accent} />;

  if (reducedMotion) {
    return <group position={[0, -0.15, 0]}>{content}</group>;
  }

  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.35}>
      <group position={[0, -0.15, 0]}>{content}</group>
    </Float>
  );
}
