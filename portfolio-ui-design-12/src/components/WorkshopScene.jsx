/* React Three Fiber uses three.js properties on JSX elements. */
/* eslint-disable react/no-unknown-property */
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useRef } from "react";
function Model() {
  const ref = useRef();
  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += Math.min(delta, 0.05) * 0.18;
    ref.current.rotation.x +=
      (state.pointer.y * 0.2 - ref.current.rotation.x) * 0.03;
  });
  return (
    <Float speed={1} rotationIntensity={0.18} floatIntensity={0.25}>
      <group ref={ref} rotation={[0.3, 0.3, 0.2]}>
        <mesh>
          <boxGeometry args={[1.3, 1.3, 1.3]} />
          <meshStandardMaterial color="#2757bd" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.7]}>
          <sphereGeometry args={[0.4, 24, 16]} />
          <meshStandardMaterial color="#e7774d" roughness={0.6} />
        </mesh>
      </group>
    </Float>
  );
}
export default function WorkshopScene() {
  return (
    <div className="workshop-scene" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 42 }}
        dpr={[1, 1.4]}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      >
        <ambientLight intensity={2} />
        <directionalLight position={[3, 4, 5]} intensity={3} />
        <Model />
      </Canvas>
    </div>
  );
}
