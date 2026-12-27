/* React Three Fiber uses three.js properties on JSX elements. */
/* eslint-disable react/no-unknown-property */
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useRef } from "react";
function Orbit() {
  const group = useRef();
  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += Math.min(delta, 0.05) * 0.12;
    group.current.rotation.x +=
      (state.pointer.y * 0.18 - group.current.rotation.x) * 0.025;
    group.current.rotation.z +=
      (-state.pointer.x * 0.18 - group.current.rotation.z) * 0.025;
  });
  return (
    <Float speed={1} rotationIntensity={0.18} floatIntensity={0.25}>
      <group ref={group} rotation={[0.4, 0.2, 0.1]}>
        <mesh>
          <icosahedronGeometry args={[1.1, 2]} />
          <meshStandardMaterial
            color="#b5a3ff"
            wireframe
            transparent
            opacity={0.35}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2.5, 0, 0]}>
          <torusGeometry args={[1.45, 0.012, 8, 120]} />
          <meshBasicMaterial color="#a6d9ff" transparent opacity={0.7} />
        </mesh>
        <mesh rotation={[0, Math.PI / 2.4, 0.4]}>
          <torusGeometry args={[1.35, 0.009, 8, 120]} />
          <meshBasicMaterial color="#c3a7ff" transparent opacity={0.55} />
        </mesh>
      </group>
    </Float>
  );
}
export default function OrbitScene() {
  return (
    <div className="orbit-scene" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      >
        <ambientLight intensity={1.2} />
        <Orbit />
      </Canvas>
    </div>
  );
}
