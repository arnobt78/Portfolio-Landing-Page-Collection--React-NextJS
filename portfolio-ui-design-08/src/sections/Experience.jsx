import SceneBoundary from '../components/SceneBoundary.jsx';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

const Developer = lazy(() => import('../components/Developer.jsx'));
import useReducedMotion from '../hooks/useReducedMotion.js';
import CanvasLoader from '../components/Loading.jsx';
import { workExperiences } from '../constants/index.js';

const WorkExperience = () => {
  /** Workflow-card interactions select a character gesture. */
  const [animationName, setAnimationName] = useState('idle');
  const reducedMotion = useReducedMotion();
  const sceneContainer = useRef(null);
  const [loadScene, setLoadScene] = useState(false);
  useEffect(() => {
    if (!window.IntersectionObserver) {
      setLoadScene(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setLoadScene(true); observer.disconnect(); }
    }, { rootMargin: '400px' });
    observer.observe(sceneContainer.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="c-space my-20" id="work">
      <div className="w-full text-white-600">
        <p data-reveal className="head-text">Tools and Workflow</p>

        <div className="work-container">
          <div ref={sceneContainer} className="work-canvas">
            {loadScene && <SceneBoundary><Canvas>
              <ambientLight intensity={7} />
              <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
              <directionalLight position={[10, 10, 10]} intensity={1} />
              <OrbitControls autoRotate={!reducedMotion} enableDamping={!reducedMotion} autoRotateSpeed={0.7} enableZoom={false} maxPolarAngle={Math.PI / 2} />

              <Suspense fallback={<CanvasLoader />}>
                <Developer position-y={-2.25} scale={2.25} animationName={animationName} reducedMotion={reducedMotion} />
              </Suspense>
            </Canvas></SceneBoundary>}
          </div>

          <div className="work-content">
            <div className="sm:py-10 py-5 sm:px-5 px-2.5">
              {workExperiences.map((item, index) => (
                <button
                  type="button"
                  key={index}
                  data-reveal data-reveal-index={index}
                  onClick={() => setAnimationName(item.animation.toLowerCase())}
                  onPointerOver={() => setAnimationName(item.animation.toLowerCase())}
                  onPointerOut={() => setAnimationName('idle')}
                  onFocus={() => setAnimationName(item.animation.toLowerCase())}
                  onBlur={() => setAnimationName('idle')}
                  className="work-content_container group w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
                  <div className="flex flex-col h-full justify-start items-center py-2">
                    <div className="work-content_logo">
                      <img className="w-full h-full" src={item.icon} alt="" />
                    </div>

                    <div className="work-content_bar" />
                  </div>

                  <div className="sm:p-5 px-2.5 py-5">
                    <p className="font-bold text-white-800">{item.name}</p>
                    <p className="text-sm mb-5">
                      {item.pos}
                    </p>
                    <p className="group-hover:text-white transition-all ease-in-out duration-500">{item.title}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;
