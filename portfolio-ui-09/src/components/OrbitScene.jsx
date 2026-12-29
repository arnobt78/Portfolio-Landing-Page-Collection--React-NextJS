/* React Three Fiber uses three.js properties on JSX elements. */
/* eslint-disable react/no-unknown-property */
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useRef } from "react";
function Toy() {
  const group = useRef();
  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += Math.min(delta, 0.05) * 0.18;
    group.current.rotation.x +=
      (state.pointer.y * 0.2 - group.current.rotation.x) * 0.03;
  });
  return (
    <Float speed={1.3} rotationIntensity={0.2} floatIntensity={0.35}>
      <group ref={group} rotation={[0.35, 0.2, 0.1]}>
        <mesh>
          <boxGeometry args={[1.3, 1.3, 1.3]} />
          <meshStandardMaterial color="#ffb34e" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.7]}>
          <sphereGeometry args={[0.4, 24, 16]} />
          <meshStandardMaterial color="#ff7398" roughness={0.6} />
        </mesh>
      </group>
    </Float>
  );
}
export default function OrbitScene() {
  return (
    <div className="desktop-scene" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 42 }}
        dpr={[1, 1.4]}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      >
        <ambientLight intensity={2} />
        <directionalLight position={[3, 4, 5]} intensity={3} />
        <Toy />
      </Canvas>
    </div>
  );
}
