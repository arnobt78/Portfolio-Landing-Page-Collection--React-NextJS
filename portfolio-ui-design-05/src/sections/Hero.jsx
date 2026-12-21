/**
 * Hero section: full-viewport intro with 3D planet (Three.js) and animated header.
 * Section id="home" is the target for nav scroll links.
 */
import { Canvas } from "@react-three/fiber";
import { Planet } from "../components/Planet";
import { Environment, Float, Lightformer } from "@react-three/drei";
import { useMediaQuery } from "react-responsive";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import { Component, Suspense } from "react";

// Keep the page usable if the optional WebGL scene cannot be rendered.
class SceneBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const Hero = ({ onSceneError }) => {
  const isMobile = useMediaQuery({ maxWidth: 853 });
  const reducedMotion = useMediaQuery({ query: "(prefers-reduced-motion: reduce)" });
  const text = `Thoughtful interfaces and interactive experiences
built with care, curiosity and
attention to detail`;
  return (
    <section id="home" className="flex flex-col justify-end min-h-screen">
      <AnimatedHeaderSection
        subTitle={"Creative development · Portfolio"}
        title={"John Doe"}
        text={text}
        textColor={"text-black"}
      />
      {/* 3D scene sits behind content; Canvas from React Three Fiber */}
      <figure
        className="absolute inset-0 -z-50"
        style={{ width: "100vw", height: "100vh" }}
      >
        <Suspense fallback={null}>
          <SceneBoundary onError={onSceneError}>
            <Canvas
              shadows="percentage"
              camera={{ position: [0, 0, -10], fov: 17.5, near: 1, far: 20 }}
            >
              <ambientLight intensity={0.5} />
              {/* Float gives subtle floating animation; smaller scale on mobile for performance/layout */}
              <Float speed={reducedMotion ? 0 : 0.5}>
                <Planet scale={isMobile ? 0.7 : 1} />
              </Float>
              <Environment resolution={256}>
                <group rotation={[-Math.PI / 3, 4, 1]}>
                  <Lightformer
                    form={"circle"}
                    intensity={2}
                    position={[0, 5, -9]}
                    scale={10}
                  />
                  <Lightformer
                    form={"circle"}
                    intensity={2}
                    position={[0, 3, 1]}
                    scale={10}
                  />
                  <Lightformer
                    form={"circle"}
                    intensity={2}
                    position={[-5, -1, -1]}
                    scale={10}
                  />
                  <Lightformer
                    form={"circle"}
                    intensity={2}
                    position={[10, 1, 0]}
                    scale={16}
                  />
                </group>
              </Environment>
            </Canvas>
          </SceneBoundary>
        </Suspense>
      </figure>
    </section>
  );
};

export default Hero;
