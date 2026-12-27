/* React Three Fiber uses three.js properties on JSX elements. */
/* eslint-disable react/no-unknown-property */

import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useRef } from "react";
function Sculpture() {
  const group = useRef();
  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += Math.min(delta, 0.05) * 0.13;
    group.current.rotation.x +=
      (state.pointer.y * 0.16 - group.current.rotation.x) * 0.025;
    group.current.rotation.z +=
      (-state.pointer.x * 0.16 - group.current.rotation.z) * 0.025;
  });
  return (
    <Float speed={1.1} rotationIntensity={0.18} floatIntensity={0.3}>
      <group ref={group} rotation={[0.4, 0.2, 0.1]}>
        <mesh>
          <icosahedronGeometry args={[1.05, 2]} />
          <meshStandardMaterial
            color="#7de7bd"
            wireframe
            transparent
            opacity={0.35}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2.5, 0, 0]}>
          <torusGeometry args={[1.45, 0.012, 8, 120]} />
          <meshBasicMaterial color="#9bf5cf" transparent opacity={0.7} />
        </mesh>
        <mesh rotation={[0, Math.PI / 2.4, 0.4]}>
          <torusGeometry args={[1.34, 0.009, 8, 120]} />
          <meshBasicMaterial color="#c2ffe5" transparent opacity={0.4} />
        </mesh>
      </group>
    </Float>
  );
}
export default function StudioScene() {
  return (
    <div className="scene" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      >
        <ambientLight intensity={1.2} />
        <Sculpture />
      </Canvas>
    </div>
  );
}
