import { lazy, Suspense, useEffect, useRef, useState } from 'react';

import Button from '../components/Button.jsx';
import SceneBoundary from '../components/SceneBoundary.jsx';
import useReducedMotion from '../hooks/useReducedMotion.js';

const Globe = lazy(() => import('react-globe.gl'));

const About = () => {
  const [copyStatus, setCopyStatus] = useState('');
  const copyTimer = useRef(null);
  useEffect(() => () => window.clearTimeout(copyTimer.current), []);
  const [showGlobe, setShowGlobe] = useState(false);
  const globeContainer = useRef(null);
  const globe = useRef(null);
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    if (!showGlobe || !globe.current) return;
    const controls = globe.current.controls();
    controls.autoRotate = !reducedMotion;
    controls.autoRotateSpeed = 0.6;
  }, [showGlobe, reducedMotion]);

  // Start the globe download before it enters view while reserving its space.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setShowGlobe(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShowGlobe(true);
        observer.disconnect();
      }
    }, { rootMargin: '400px' });
    observer.observe(globeContainer.current);
    return () => observer.disconnect();
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText('contact@arnobmahmud.com');
      setCopyStatus('Email copied.');
      window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopyStatus(''), 2000);
    } catch {
      window.clearTimeout(copyTimer.current);
      setCopyStatus('Unable to copy. Please select the email address.');
    }
  };

  return (
    <section className="c-space my-20" id="about">
      <div className="grid xl:grid-cols-3 xl:grid-rows-6 md:grid-cols-2 grid-cols-1 gap-5 h-full">
        <div className="col-span-1 xl:row-span-3">
          <div data-reveal data-reveal-index="0" className="grid-container">
            <div className="portrait-composition" aria-label="Creative developer portraits">
              <img data-parallax src="assets/grid1.png" alt="" />
              {[0, 1, 2].map((index) => <span key={index} className={`portrait-tile portrait-tile-${index}`} />)}
            </div>

            <div>
              <p data-reveal className="grid-headtext">A passion for thoughtful interfaces</p>
              <p data-reveal data-reveal-index="1" className="grid-subtext">
                Exploring responsive interfaces, interactive visuals, and the details that make a web experience feel intuitive.
              </p>
            </div>
          </div>
        </div>

        <div className="col-span-1 xl:row-span-3">
          <div data-reveal data-reveal-index="1" className="grid-container">
            <div className="tech-orbit" aria-label="React, TypeScript and Tailwind CSS">
              <div className="tech-orbit-core">&lt;/&gt;</div>
              {['react.svg', 'typescript.png', 'tailwindcss.png'].map((icon) => <span key={icon}><img src={`/assets/${icon}`} alt="" /></span>)}
            </div>

            <div>
              <p data-reveal className="grid-headtext">Tech Stack</p>
              <p data-reveal data-reveal-index="1" className="grid-subtext">
                I specialize in a variety of languages, frameworks, and tools that allow me to build robust and scalable
                applications
              </p>
            </div>
          </div>
        </div>

        <div className="col-span-1 xl:row-span-4">
          <div data-reveal data-reveal-index="2" className="grid-container">
            <div ref={globeContainer} className="rounded-3xl w-full h-[326px] flex justify-center items-center">
              {/* react-globe.gl: night earth texture with optional label (e.g. location). */}
              {showGlobe && <SceneBoundary><Suspense fallback={null}><Globe ref={globe}
                onGlobeReady={() => { if (globe.current) { globe.current.controls().autoRotate = !reducedMotion; globe.current.controls().autoRotateSpeed = 0.6; } }}
                height={326}
                width={326}
                backgroundColor="rgba(0, 0, 0, 0)"
                backgroundImageOpacity={0.5}
                showAtmosphere
                showGraticules
                globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
                bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
                labelsData={[]}
              /></Suspense></SceneBoundary>}
            </div>
            <div>
              <p data-reveal className="grid-headtext">Built for collaboration</p>
              <p data-reveal data-reveal-index="1" className="grid-subtext">Thoughtful communication helps turn ideas into useful digital experiences.</p>
              <Button href="#contact" name="Contact Me" isBeam containerClass="w-full mt-10" />
            </div>
          </div>
        </div>

        <div className="xl:col-span-2 xl:row-span-3">
          <div data-reveal data-reveal-index="3" className="grid-container">
            <div className="circuit-art"><img data-parallax src="assets/grid3.png" alt="" /><span /></div>

            <div>
              <p data-reveal className="grid-headtext">My Passion for Coding</p>
              <p data-reveal data-reveal-index="1" className="grid-subtext">
                I love solving problems and building things through code. Programming isn&apos;t just my
                profession—it&apos;s my passion. I enjoy exploring new technologies, and enhancing my skills.
              </p>
            </div>
          </div>
        </div>

        <div className="xl:col-span-1 xl:row-span-2">
          <div data-reveal data-reveal-index="4" className="grid-container">
            <div className="dial-display" aria-hidden="true">
              <div className="rotary-dial">
                <div className="rotary-wheel">
                  {['8', '9', '0', '6', '7'].map((number, index) => (
                    <span className={`rotary-number rotary-number-${index}`} key={index}>{number}</span>
                  ))}
                  <span className="rotary-hub" />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <p className="grid-subtext text-center">Contact me</p>
              <button type="button" className="copy-container mx-auto" onClick={handleCopy} aria-label="Copy email address">
                <img src={copyStatus === 'Email copied.' ? 'assets/tick.svg' : 'assets/copy.svg'} alt="" />
                <span className="grid-subtext">contact@arnobmahmud.com</span>
              </button>
              <p role="status" className={copyStatus === 'Email copied.' ? 'sr-only' : 'text-center text-white-600'}>{copyStatus}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
