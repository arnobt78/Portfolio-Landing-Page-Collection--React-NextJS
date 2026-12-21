/**
 * HeroExperience — Hero 3D scene: Room GLB, HeroLights, Particles. Responsive scale (mobile 0.7)
 * and OrbitControls (zoom off on tablet). Suspense wraps async assets (Room, etc.).
 */
import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useMediaQuery } from "react-responsive";

import { Room } from "./Room";
import HeroLights from "./HeroLights";
import Particles from "./Particles";
import { Suspense, useEffect, useRef, useState } from "react";
import SceneBoundary, { SceneFallback } from "../SceneBoundary";

const HeroExperience = () => {
  const isMobile = useMediaQuery({ query: "(max-width: 768px)" });
  const isTablet = useMediaQuery({ query: "(max-width: 1024px)" });
  const reducedMotion = useMediaQuery({ query: "(prefers-reduced-motion: reduce)" });
  const sceneRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === "undefined");
  const [pageVisible, setPageVisible] = useState(() => typeof document === "undefined" || !document.hidden);

  useEffect(() => {
    const element = sceneRef.current;
    if (!element) return;
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  useEffect(() => {
    const element = sceneRef.current;
    if (!element) return;
    // Listen on the scene container so the canvas event manager cannot swallow hover.
    const enter = (event) => {
      if (event.pointerType !== "touch") setHovered(true);
    };
    const leave = (event) => {
      if (event.pointerType !== "touch") setHovered(false);
    };
    element.addEventListener("pointerenter", enter);
    element.addEventListener("pointerleave", leave);
    return () => {
      element.removeEventListener("pointerenter", enter);
      element.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div
      ref={sceneRef}
      className="h-full w-full"
    >
    <SceneBoundary>
    <Canvas fallback={<SceneFallback />} camera={{ position: [0, 0, 15], fov: 45 }}>
      {/* deep blue ambient */}
      <ambientLight intensity={0.2} color="#1a1a40" />
      {/* Configure OrbitControls to disable panning and control zoom based on device type */}
      <OrbitControls
        autoRotate={visible && pageVisible && !reducedMotion && !hovered && !interacting}
        autoRotateSpeed={0.45}
        // Clear residual orbit damping on hover, while retaining it during manual drags.
        enableDamping={!hovered || interacting}
        onStart={() => setInteracting(true)}
        onEnd={() => setInteracting(false)}
        enablePan={false} // Prevents panning of the scene
        enableZoom={!isTablet} // Disables zoom on tablets
        maxDistance={20} // Maximum distance for zooming out
        minDistance={5} // Minimum distance for zooming in
        minPolarAngle={Math.PI / 5} // Minimum angle for vertical rotation
        maxPolarAngle={Math.PI / 2} // Maximum angle for vertical rotation
      />

      <Suspense fallback={null}>
        <HeroLights />
        <Particles count={100} />
        <group
          scale={isMobile ? 0.7 : 1}
          position={[0, -3.5, 0]}
          rotation={[0, -Math.PI / 4, 0]}
        >
          <Room />
        </group>
      </Suspense>
    </Canvas>
    </SceneBoundary>
    </div>
  );
};

export default HeroExperience;
