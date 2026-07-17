"use client";

import { Float, MeshDistortMaterial } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

export type FoodDishId =
  | "jeweledRice"
  | "ghormehSabzi"
  | "saffronChicken"
  | "herbKitchen";

/** Map shop categories / slugs → dish sculpture. */
export function dishForCategory(category: string, slug = ""): FoodDishId {
  const key = `${category} ${slug}`.toLowerCase();
  if (key.includes("ghormeh") || key.includes("stew")) return "ghormehSabzi";
  if (
    key.includes("chicken") ||
    key.includes("morgh") ||
    key.includes("saffron") ||
    key.includes("gaz") ||
    key.includes("sweet")
  ) {
    return "saffronChicken";
  }
  if (
    key.includes("rice") ||
    key.includes("basmati") ||
    key.includes("hashemi") ||
    key.includes("barberry")
  ) {
    return "jeweledRice";
  }
  return "herbKitchen";
}

function CeramicPlate({ radius = 0.75 }: { radius?: number }) {
  return (
    <group>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.02, 0]}
        receiveShadow
        castShadow
      >
        <cylinderGeometry args={[radius, radius * 0.96, 0.045, 64]} />
        <meshStandardMaterial color="#f3ebe0" roughness={0.32} metalness={0.08} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]} receiveShadow>
        <cylinderGeometry args={[radius * 0.82, radius * 0.82, 0.02, 64]} />
        <meshStandardMaterial color="#e8dfd2" roughness={0.4} />
      </mesh>
    </group>
  );
}

function CeramicBowl() {
  return (
    <group>
      <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.55, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
        <meshStandardMaterial
          color="#f0e6d8"
          roughness={0.35}
          metalness={0.06}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, 0.06, 0]} receiveShadow>
        <cylinderGeometry args={[0.28, 0.34, 0.08, 32]} />
        <meshStandardMaterial color="#e5d9c8" roughness={0.45} />
      </mesh>
    </group>
  );
}

/** Jeweled rice: dense grain mound + barberry / pistachio jewels */
function JeweledRiceSculpture({ focus = 0 }: { focus?: number }) {
  const grains = useMemo(() => {
    const items: {
      key: number;
      position: [number, number, number];
      rotation: [number, number, number];
      scale: [number, number, number];
      color: string;
    }[] = [];

    // Fill a dome with elongated "grain" capsules
    for (let i = 0; i < 420; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * Math.PI * 2;
      const r = Math.sqrt(v) * 0.48;
      const h = Math.max(0, 0.42 * (1 - (r / 0.48) ** 2)) + Math.random() * 0.04;
      const jewel = i % 17 === 0;
      const pist = i % 23 === 0;
      items.push({
        key: i,
        position: [Math.cos(theta) * r, 0.08 + h, Math.sin(theta) * r],
        rotation: [
          (Math.random() - 0.5) * 0.8,
          Math.random() * Math.PI,
          (Math.random() - 0.5) * 0.6,
        ],
        scale: jewel || pist ? [1, 1, 1] : [0.7 + Math.random() * 0.5, 1.4, 0.7],
        color: jewel ? "#9C3B2E" : pist ? "#7C8B5E" : i % 5 === 0 ? "#E2A227" : "#f3e0b0",
      });
    }
    return items;
  }, []);

  return (
    <group>
      <CeramicPlate />
      {/* Soft rice mass under grains for silhouette */}
      <mesh position={[0, 0.22, 0]} castShadow>
        <sphereGeometry args={[0.42, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        <meshStandardMaterial
          color="#f0d9a0"
          roughness={0.85}
          emissive="#E2A227"
          emissiveIntensity={0.05 + focus * 0.12}
        />
      </mesh>
      {grains.map((g) =>
        g.color === "#9C3B2E" || g.color === "#7C8B5E" ? (
          <mesh
            key={g.key}
            position={g.position}
            castShadow
            scale={g.color === "#9C3B2E" ? 0.035 : 0.028}
          >
            <sphereGeometry args={[1, 10, 10]} />
            <meshStandardMaterial color={g.color} roughness={0.5} />
          </mesh>
        ) : (
          <mesh
            key={g.key}
            position={g.position}
            rotation={g.rotation}
            scale={g.scale.map((s) => s * 0.028) as [number, number, number]}
            castShadow
          >
            <capsuleGeometry args={[0.5, 1.4, 4, 6]} />
            <meshStandardMaterial color={g.color} roughness={0.7} />
          </mesh>
        ),
      )}
    </group>
  );
}

/** Ghormeh: bowl + distorting stew volume + limoo + beans */
function GhormehSculpture({ focus = 0 }: { focus?: number }) {
  const stew = useRef<THREE.Mesh>(null);
  const limoos = useMemo(
    () =>
      [
        [-0.12, 0.42, 0.1],
        [0.16, 0.4, -0.08],
        [0.02, 0.46, 0.18],
      ] as [number, number, number][],
    [],
  );
  const beans = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => {
        const a = (i / 18) * Math.PI * 2;
        const r = 0.12 + (i % 4) * 0.05;
        return {
          key: i,
          position: [Math.cos(a) * r, 0.38 + (i % 3) * 0.02, Math.sin(a) * r] as [
            number,
            number,
            number,
          ],
        };
      }),
    [],
  );

  useFrame((state) => {
    if (!stew.current) return;
    stew.current.rotation.y = state.clock.elapsedTime * 0.05;
  });

  return (
    <group>
      <CeramicBowl />
      <mesh ref={stew} position={[0, 0.34, 0]} castShadow>
        <sphereGeometry args={[0.4, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        <MeshDistortMaterial
          color="#2f3d28"
          emissive="#1a2816"
          emissiveIntensity={0.15 + focus * 0.25}
          roughness={0.35}
          metalness={0.15}
          distort={0.22}
          speed={1.4}
        />
      </mesh>
      {/* Glossy oil patches */}
      <mesh position={[0.08, 0.48, 0.05]} rotation={[-Math.PI / 2.2, 0.2, 0]}>
        <circleGeometry args={[0.1, 24]} />
        <meshPhysicalMaterial
          color="#3d4f32"
          roughness={0.1}
          metalness={0.2}
          clearcoat={1}
          clearcoatRoughness={0.15}
          transparent
          opacity={0.7}
        />
      </mesh>
      {limoos.map((pos, i) => (
        <mesh
          key={`limoo-${i}`}
          position={pos}
          castShadow
          rotation={[0.4 * i, 0.7 * i, 0.2]}
          scale={[1, 0.85, 1]}
        >
          <sphereGeometry args={[0.09, 20, 20]} />
          <meshStandardMaterial color="#4A3B2A" roughness={0.92} />
        </mesh>
      ))}
      {beans.map((b) => (
        <mesh key={b.key} position={b.position} castShadow scale={[1, 0.7, 1.1]}>
          <sphereGeometry args={[0.035, 12, 12]} />
          <meshStandardMaterial color="#6b2a22" roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

/** Saffron chicken pieces + saffron rice ridge */
function SaffronChickenSculpture({ focus = 0 }: { focus?: number }) {
  const pieces = useMemo(
    () => [
      { pos: [-0.18, 0.2, 0.05] as [number, number, number], rot: [0.2, 0.4, 0.1] as [number, number, number], s: 1 },
      { pos: [0.2, 0.18, -0.08] as [number, number, number], rot: [-0.1, -0.5, 0.2] as [number, number, number], s: 0.9 },
      { pos: [0.02, 0.22, 0.2] as [number, number, number], rot: [0.3, 0.1, -0.2] as [number, number, number], s: 0.85 },
    ],
    [],
  );

  return (
    <group>
      <CeramicPlate radius={0.78} />
      {/* Saffron rice nest */}
      <mesh position={[0.12, 0.14, -0.22]} castShadow>
        <sphereGeometry args={[0.28, 28, 20, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        <meshStandardMaterial
          color="#E2A227"
          emissive="#E2A227"
          emissiveIntensity={0.12 + focus * 0.2}
          roughness={0.75}
        />
      </mesh>
      {pieces.map((p, i) => (
        <group key={i} position={p.pos} rotation={p.rot} scale={p.s}>
          {/* Drumstick-ish body */}
          <mesh castShadow position={[0, 0.08, 0]} rotation={[0.6, 0, 0.3]}>
            <capsuleGeometry args={[0.1, 0.22, 8, 16]} />
            <meshPhysicalMaterial
              color="#d4921c"
              emissive="#E2A227"
              emissiveIntensity={0.18 + focus * 0.2}
              roughness={0.35}
              metalness={0.15}
              clearcoat={0.6}
              clearcoatRoughness={0.25}
            />
          </mesh>
          <mesh castShadow position={[0.02, 0.2, -0.06]} rotation={[0.2, 0, 0]}>
            <sphereGeometry args={[0.12, 20, 20]} />
            <meshPhysicalMaterial
              color="#c47a1c"
              emissive="#E2A227"
              emissiveIntensity={0.12}
              roughness={0.4}
              clearcoat={0.5}
            />
          </mesh>
        </group>
      ))}
      {/* Grilled tomato */}
      <mesh position={[-0.35, 0.12, -0.2]} castShadow>
        <sphereGeometry args={[0.1, 20, 16]} />
        <meshStandardMaterial color="#9C3B2E" roughness={0.55} />
      </mesh>
    </group>
  );
}

/** Herb kitchen: rice + green herb mound + leaf flakes */
function HerbKitchenSculpture({ focus = 0 }: { focus?: number }) {
  const leaves = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => {
        const a = Math.random() * Math.PI * 2;
        const r = Math.random() * 0.35;
        return {
          key: i,
          position: [
            Math.cos(a) * r + 0.15,
            0.18 + Math.random() * 0.22,
            Math.sin(a) * r - 0.05,
          ] as [number, number, number],
          rotation: [
            Math.random() * Math.PI,
            Math.random() * Math.PI,
            Math.random() * Math.PI,
          ] as [number, number, number],
          color: i % 3 === 0 ? "#5f7348" : i % 3 === 1 ? "#7C8B5E" : "#3f5232",
        };
      }),
    [],
  );

  return (
    <group>
      <CeramicPlate />
      <mesh position={[-0.2, 0.16, 0.05]} castShadow>
        <sphereGeometry args={[0.28, 28, 20, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        <meshStandardMaterial color="#f0e6d0" roughness={0.8} />
      </mesh>
      <mesh position={[0.18, 0.2, -0.05]} castShadow>
        <sphereGeometry args={[0.3, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.6]} />
        <MeshDistortMaterial
          color="#4e613c"
          emissive="#2d3c22"
          emissiveIntensity={0.12 + focus * 0.2}
          roughness={0.55}
          distort={0.28}
          speed={1.2}
        />
      </mesh>
      {leaves.map((l) => (
        <mesh key={l.key} position={l.position} rotation={l.rotation} castShadow>
          <boxGeometry args={[0.06, 0.005, 0.03]} />
          <meshStandardMaterial color={l.color} roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}

const DISHES = {
  jeweledRice: JeweledRiceSculpture,
  ghormehSabzi: GhormehSculpture,
  saffronChicken: SaffronChickenSculpture,
  herbKitchen: HerbKitchenSculpture,
} as const;

type Props = {
  dish: FoodDishId;
  focus?: number;
  reducedMotion?: boolean;
};

/**
 * Real volumetric Persian dish sculptures — rotate to see depth.
 * Later: swap this component for `useGLTF(modelPath)` without changing callers.
 */
export function FoodDish3D({ dish, focus = 0, reducedMotion }: Props) {
  const Dish = DISHES[dish];
  const content = <Dish focus={focus} />;

  if (reducedMotion) {
    return <group position={[0, 0, 0]}>{content}</group>;
  }

  return (
    <Float speed={1} rotationIntensity={0.12} floatIntensity={0.2}>
      {content}
    </Float>
  );
}

/** @deprecated alias kept so older imports keep working during swap */
export const FoodPlate = FoodDish3D;

export const FOOD_TEXTURES: Record<FoodDishId, string> = {
  jeweledRice: "/images/food/jeweled-rice.png",
  ghormehSabzi: "/images/food/ghormeh-sabzi.png",
  saffronChicken: "/images/food/saffron-chicken.png",
  herbKitchen: "/images/food/herb-kitchen.png",
};
