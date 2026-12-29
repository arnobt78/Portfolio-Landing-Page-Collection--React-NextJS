import SceneBoundary from '../components/SceneBoundary.jsx';
import useReducedMotion from '../hooks/useReducedMotion.js';
import { Leva } from 'leva';
import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { useMediaQuery } from 'react-responsive';
import { PerspectiveCamera } from '@react-three/drei';

import Cube from '../components/Cube.jsx';
import Rings from '../components/Rings.jsx';
import ReactLogo from '../components/ReactLogo.jsx';
import Button from '../components/Button.jsx';
import Target from '../components/Target.jsx';
import CanvasLoader from '../components/Loading.jsx';
import HeroCamera from '../components/HeroCamera.jsx';
import { calculateSizes } from '../constants/index.js';
import { HackerRoom } from '../components/HackerRoom.jsx';

const Hero = () => {
  // Use media queries to determine screen size for responsive 3D layout
  const reducedMotion = useReducedMotion();
  const isSmall = useMediaQuery({ maxWidth: 440 });
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1024 });

  const sizes = calculateSizes(isSmall, isMobile, isTablet);

  return (
    <section className="min-h-screen w-full flex flex-col relative" id="home">
      {/* Headline and tagline; 3D canvas is absolute so it sits behind/around the text */}
      <div className="w-full mx-auto flex flex-col sm:mt-36 mt-20 c-space gap-3">
        <p data-reveal className="sm:text-3xl text-xl font-medium text-white text-center font-generalsans">
          Hello, welcome to my portfolio <span className="waving-hand">👋</span>
        </p>
        <p data-reveal data-reveal-index="1" className="hero_tag text-gray_gradient">Building Products & Brands</p>
      </div>

      <div className="w-full h-full absolute inset-0">
        <SceneBoundary><Canvas className="w-full h-full">
          {/* Suspense shows CanvasLoader while GLTF/textures load */}
          <Suspense fallback={<CanvasLoader />}>
            {/* To hide controller */}
            <Leva hidden />
            <PerspectiveCamera makeDefault position={[0, 0, 30]} />

            <HeroCamera>
              <HackerRoom scale={sizes.deskScale} position={sizes.deskPosition} rotation={[0.1, -Math.PI, 0]} />
            </HeroCamera>

            {!reducedMotion && <group>
              <Target position={sizes.targetPosition} />
              <ReactLogo position={sizes.reactLogoPosition} />
              <Rings position={sizes.ringPosition} />
              <Cube position={sizes.cubePosition} />
            </group>}

            <ambientLight intensity={1} />
            <directionalLight position={[10, 10, 10]} intensity={0.5} />
          </Suspense>
        </Canvas></SceneBoundary>
      </div>

      <div data-reveal data-reveal-index="2" className="absolute bottom-7 left-0 right-0 w-full z-10 c-space">
        <Button href="#about" name="Let's work together" isBeam containerClass="sm:w-fit w-full sm:min-w-96" />
      </div>
    </section>
  );
};

export default Hero;
