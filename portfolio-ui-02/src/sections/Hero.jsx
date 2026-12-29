import useReducedMotion from "../hooks/useReducedMotion";
/**
 * Hero section - full-screen landing with 3D astronaut, parallax background, and animated text.
 * Uses React Three Fiber for WebGL; camera follows mouse via Rig component.
 */
import { Canvas, useFrame } from "@react-three/fiber";
import HeroText from "../components/HeroText";
import ParallaxBackground from "../components/parallaxBackground";
import { Astronaut } from "../components/Astronaut";
import { Float } from "@react-three/drei";
import { useMediaQuery } from "react-responsive";
import { easing } from "maath";
import { Suspense } from "react";
import Loader from "../components/Loader";
import SceneFallback from "../components/SceneFallback";

const Hero = () => {
  // Adjust astronaut scale/position for smaller screens to fit viewport
  const reducedMotion = useReducedMotion();
  const isMobile = useMediaQuery({ maxWidth: 853 });
  return (
    <section id="home" className="flex items-start justify-center min-h-screen overflow-hidden md:items-start md:justify-start c-space">
      <HeroText />
      <ParallaxBackground />
      <figure
        className="absolute inset-0"
        style={{ width: "100vw", height: "100vh" }}
      >
        <SceneFallback>
        <Loader />
        <Canvas camera={{ position: [0, 1, 3] }}>
          <Suspense fallback={null}>
            <Float speed={reducedMotion ? 0 : 1}>
              <Astronaut
                reducedMotion={reducedMotion}
                scale={isMobile && 0.23}
                position={isMobile && [0, -1.5, 0]}
              />
            </Float>
            <Rig reducedMotion={reducedMotion} />
          </Suspense>
        </Canvas>
        </SceneFallback>
      </figure>
    </section>
  );
};

/** Rig: runs every frame; smoothly moves camera based on mouse position (parallax-like effect) */
function Rig({ reducedMotion }) {
  return useFrame((state, delta) => {
    if (reducedMotion) return;
    easing.damp3(
      state.camera.position,
      [state.mouse.x / 10, 1 + state.mouse.y / 10, 3],
      0.5,
      delta,
    );
  });
}

export default Hero;
