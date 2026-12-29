import SceneBoundary from '../components/SceneBoundary.jsx';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Suspense, useEffect, useRef, useState } from 'react';
import useReducedMotion from '../hooks/useReducedMotion.js';
import { Canvas } from '@react-three/fiber';
import { Center, OrbitControls } from '@react-three/drei';

import { myProjects } from '../constants/index.js';
import CanvasLoader from '../components/Loading.jsx';
import DemoComputer from '../components/DemoComputer.jsx';

const projectCount = myProjects.length;

const Projects = () => {
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [autoplayPaused, setAutoplayPaused] = useState(false);
  const [focused, setFocused] = useState(false);
  const [manuallySelected, setManuallySelected] = useState(false);
  const [pageVisible, setPageVisible] = useState(!document.hidden);
  const carousel = useRef(null);
  const reducedMotion = useReducedMotion();

  // Do not advance while the carousel is offscreen, hidden, focused or being inspected.
  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (!entry.isIntersecting) setManuallySelected(false);
    }, { threshold: 0.15 });
    observer.observe(carousel.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const update = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);
  useEffect(() => {
    if (!visible || paused || autoplayPaused || focused || manuallySelected || !pageVisible || reducedMotion) return;
    const timer = window.setInterval(() => setSelectedProjectIndex((index) => (index + 1) % projectCount), 4000);
    return () => window.clearInterval(timer);
  }, [visible, paused, autoplayPaused, focused, manuallySelected, pageVisible, reducedMotion]);

  /** Carousel: previous/next with wrap (last -> first, first -> last). */
  const handleNavigation = (direction) => {
    // Keep an explicit selection stable until the visitor leaves this section.
    setManuallySelected(true);
    setSelectedProjectIndex((prevIndex) => {
      if (direction === 'previous') {
        return prevIndex === 0 ? projectCount - 1 : prevIndex - 1;
      } else {
        return prevIndex === projectCount - 1 ? 0 : prevIndex + 1;
      }
    });
  };

  // Animate in project title/desc when selection changes (staggered fade-in).
  useGSAP(() => {
    if (reducedMotion) return;
    gsap.fromTo(`.animatedText`, { opacity: 0 }, { opacity: 1, duration: 1, stagger: 0.2, ease: 'power2.inOut' });
  }, { dependencies: [selectedProjectIndex, reducedMotion], revertOnUpdate: true });

  const currentProject = myProjects[selectedProjectIndex];

  return (
    <section className="c-space my-20">
      <p data-reveal className="head-text">Project Showcase</p>
      <p data-reveal data-reveal-index="1" className="text-white-600 mt-3">Sample project concepts presented to explore design and interaction.</p>

      <div ref={carousel} className="grid lg:grid-cols-2 grid-cols-1 mt-12 gap-5 w-full"
        onPointerEnter={(event) => { if (event.pointerType === 'mouse') setPaused(true); }}
        onPointerLeave={(event) => { if (event.pointerType === 'mouse') setPaused(false); }}
        onTouchStart={() => setPaused(true)} onTouchEnd={() => setPaused(false)} onTouchCancel={() => setPaused(false)}
        onFocusCapture={() => setFocused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
        <div data-reveal className="flex flex-col gap-5 relative sm:p-10 py-10 px-5 shadow-2xl shadow-black-200">
          <div className="absolute top-0 right-0">
            <img data-parallax src={currentProject.spotlight} alt="spotlight" className="w-full h-96 object-cover rounded-xl" />
          </div>

          <div className="p-3 backdrop-filter backdrop-blur-3xl w-fit rounded-lg" style={currentProject.logoStyle}>
            <img className="w-10 h-10 shadow-sm" src={currentProject.logo} alt="logo" />
          </div>

          {/* Invisible copies let the grid reserve the tallest description at the current width. */}
          <div className="grid my-5">
            {myProjects.map((project) => (
              <div key={project.title} aria-hidden="true" className="invisible col-start-1 row-start-1 flex flex-col gap-5 text-white-600">
                <p className="text-white text-2xl font-semibold">{project.title}</p>
                <p>{project.desc}</p>
                <p>{project.subdesc}</p>
              </div>
            ))}
            <div className="col-start-1 row-start-1 flex flex-col gap-5 text-white-600">
              <p className="text-white text-2xl font-semibold animatedText">{currentProject.title}</p>
              <p className="animatedText">{currentProject.desc}</p>
              <p className="animatedText">{currentProject.subdesc}</p>
            </div>
          </div>

          <div className="flex items-center justify-between flex-wrap gap-5">
            <div className="flex items-center gap-3">
              {currentProject.tags.map((tag, index) => (
                <div key={index} className="tech-logo">
                  <img src={tag.path} alt={tag.name} />
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-between items-center gap-3 mt-7">
            <button type="button" aria-label="Previous project" className="arrow-btn" onClick={() => handleNavigation('previous')}>
              <img src="/assets/left-arrow.png" alt="left arrow" />
            </button>

            <button type="button" className="text-sm text-white-600 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              onClick={() => { setAutoplayPaused(!(autoplayPaused || manuallySelected)); setManuallySelected(false); }}
              disabled={reducedMotion}>
              {reducedMotion ? 'Autoplay off' : autoplayPaused || manuallySelected ? 'Resume autoplay' : 'Pause autoplay'}
            </button>

            <button type="button" aria-label="Next project" className="arrow-btn" onClick={() => handleNavigation('next')}>
              <img src="/assets/right-arrow.png" alt="right arrow" className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div data-reveal data-reveal-index="1" className="border border-black-300 bg-black-200 rounded-lg h-96 md:h-full">
          <SceneBoundary><Canvas>
            <ambientLight intensity={Math.PI} />
            <directionalLight position={[10, 10, 5]} />
            <Center>
              <Suspense fallback={<CanvasLoader />}>
                <group scale={2} position={[0, -3, 0]} rotation={[0, -0.1, 0]}>
                  {/* Video texture from current project is applied to the 3D monitor screen. */}
                  <DemoComputer texture={currentProject.texture} />
                </group>
              </Suspense>
            </Center>
            <OrbitControls maxPolarAngle={Math.PI / 2} enableZoom={false} />
          </Canvas></SceneBoundary>
        </div>
      </div>
    </section>
  );
};

export default Projects;
