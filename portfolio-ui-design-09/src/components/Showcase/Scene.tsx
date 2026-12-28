"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";
function Sculpture() {
  const shape = useRef<Group>(null);
  useFrame(({ pointer }, delta) => {
    if (!shape.current) return;
    shape.current.rotation.y += Math.min(delta, 0.05) * 0.22;
    shape.current.rotation.x +=
      (pointer.y * 0.25 - shape.current.rotation.x) * 0.04;
  });
  return (
    <group ref={shape}>
      <mesh rotation={[0.35, 0.3, 0.2]}>
        <boxGeometry args={[1.5, 1.5, 1.5]} />
        <meshStandardMaterial color="#f45d2f" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0, 0.85]}>
        <sphereGeometry args={[0.45, 24, 16]} />
        <meshStandardMaterial color="#f6cf36" roughness={0.5} />
      </mesh>
    </group>
  );
}
export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 40 }}
      dpr={[1, 1.4]}
      gl={{ alpha: true, antialias: true }}
      style={{ touchAction: "pan-y" }}
    >
      <ambientLight intensity={2} />
      <directionalLight position={[3, 4, 5]} intensity={3} />
      <Sculpture />
    </Canvas>
  );
}
