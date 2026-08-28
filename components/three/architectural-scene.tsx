"use client";

import { Edges } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";

type ArchitecturalSceneProps = { readonly active: boolean };

const blocks = [
  {
    id: "b1",
    position: [-2.4, -1.55, 0] as const,
    scale: [1.4, 0.7, 1.3] as const,
  },
  {
    id: "b2",
    position: [-0.8, -1.15, -0.4] as const,
    scale: [1.4, 1.5, 1.1] as const,
  },
  {
    id: "b3",
    position: [0.8, -0.7, -0.8] as const,
    scale: [1.3, 2.4, 1.2] as const,
  },
  {
    id: "b4",
    position: [2.25, -1.25, -0.25] as const,
    scale: [1.2, 1.3, 1.4] as const,
  },
] as const;

function Structure() {
  const group = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth - 0.5) * 0.45;
      pointer.current.y = (event.clientY / window.innerHeight - 0.5) * 0.2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      -0.28 +
        pointer.current.x +
        Math.sin(state.clock.elapsedTime * 0.18) * 0.05,
      2.6,
      delta,
    );
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      0.08 + pointer.current.y,
      2.6,
      delta,
    );
  });

  return (
    <group ref={group} position={[0.4, -0.15, 0]} rotation={[0.08, -0.28, 0]}>
      {blocks.map((block) => (
        <mesh key={block.id} position={block.position} scale={block.scale}>
          <boxGeometry />
          <meshStandardMaterial
            color="#171b20"
            metalness={0.55}
            roughness={0.48}
          />
          <Edges color="#e7a52b" threshold={15} />
        </mesh>
      ))}

      <group position={[0.5, 0.6, 0.15]}>
        <mesh position={[0, 1.2, 0]} scale={[0.12, 5.5, 0.12]}>
          <boxGeometry />
          <meshStandardMaterial
            color="#e7a52b"
            metalness={0.4}
            roughness={0.5}
          />
        </mesh>
        <mesh position={[-0.8, 3.9, 0]} scale={[3.4, 0.12, 0.12]}>
          <boxGeometry />
          <meshStandardMaterial
            color="#e7a52b"
            metalness={0.4}
            roughness={0.5}
          />
          <Edges color="#f3f0e8" />
        </mesh>
        <mesh position={[-2.25, 2.4, 0]} scale={[0.035, 1.55, 0.035]}>
          <boxGeometry />
          <meshBasicMaterial color="#a7adb4" />
        </mesh>
        <mesh position={[-2.25, 0.9, 0]} scale={[0.35, 0.25, 0.35]}>
          <boxGeometry />
          <meshStandardMaterial color="#e7a52b" />
        </mesh>
      </group>

      <gridHelper
        args={[12, 12, "#a7adb4", "#353b42"]}
        position={[0, -1.92, 0]}
      />
    </group>
  );
}

export default function ArchitecturalScene({
  active,
}: ArchitecturalSceneProps) {
  return (
    <Canvas
      camera={{ position: [7, 4.2, 8.5], fov: 38 }}
      dpr={[1, 1.45]}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
      role="presentation"
    >
      <ambientLight intensity={1.3} />
      <directionalLight color="#fff3d9" intensity={3.1} position={[4, 8, 6]} />
      <directionalLight
        color="#e7a52b"
        intensity={1.2}
        position={[-5, 2, -2]}
      />
      <Structure />
    </Canvas>
  );
}
