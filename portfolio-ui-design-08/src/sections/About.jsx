import { lazy, Suspense, useEffect, useRef, useState } from 'react';

import Button from '../components/Button.jsx';
import SceneBoundary from '../components/SceneBoundary.jsx';

const Globe = lazy(() => import('react-globe.gl'));

const About = () => {
  const [copyStatus, setCopyStatus] = useState('');
  const [showGlobe, setShowGlobe] = useState(false);
  const globeContainer = useRef(null);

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
    } catch {
      setCopyStatus('Unable to copy. Please select the email address.');
    }
  };

  return (
    <section className="c-space my-20" id="about">
      <div className="grid xl:grid-cols-3 xl:grid-rows-6 md:grid-cols-2 grid-cols-1 gap-5 h-full">
        <div className="col-span-1 xl:row-span-3">
          <div className="grid-container">
            <img src="assets/grid1.png" alt="grid-1" className="w-full sm:h-[276px] h-fit object-contain" />

            <div>
              <p className="grid-headtext">Hi, I’m John Doe</p>
              <p className="grid-subtext">
                With 12 years of experience, I have honed my skills in both frontend and backend dev, creating dynamic
                and responsive websites.
              </p>
            </div>
          </div>
        </div>

        <div className="col-span-1 xl:row-span-3">
          <div className="grid-container">
            <img src="assets/grid2.png" alt="grid-2" className="w-full sm:h-[276px] h-fit object-contain" />

            <div>
              <p className="grid-headtext">Tech Stack</p>
              <p className="grid-subtext">
                I specialize in a variety of languages, frameworks, and tools that allow me to build robust and scalable
                applications
              </p>
            </div>
          </div>
        </div>

        <div className="col-span-1 xl:row-span-4">
          <div className="grid-container">
            <div ref={globeContainer} className="rounded-3xl w-full h-[326px] flex justify-center items-center">
              {/* react-globe.gl: night earth texture with optional label (e.g. location). */}
              {showGlobe && <SceneBoundary><Suspense fallback={null}><Globe
                height={326}
                width={326}
                backgroundColor="rgba(0, 0, 0, 0)"
                backgroundImageOpacity={0.5}
                showAtmosphere
                showGraticules
                globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
                bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
                labelsData={[{ lat: 40, lng: -100, text: 'Rjieka, Croatia', color: 'white', size: 15 }]}
              /></Suspense></SceneBoundary>}
            </div>
            <div>
              <p className="grid-headtext">I’m very flexible with time zone communications & locations</p>
              <p className="grid-subtext">I&apos;m based in Rjieka, Croatia and open to remote work worldwide.</p>
              <Button href="#contact" name="Contact Me" isBeam containerClass="w-full mt-10" />
            </div>
          </div>
        </div>

        <div className="xl:col-span-2 xl:row-span-3">
          <div className="grid-container">
            <img src="assets/grid3.png" alt="grid-3" className="w-full sm:h-[266px] h-fit object-contain" />

            <div>
              <p className="grid-headtext">My Passion for Coding</p>
              <p className="grid-subtext">
                I love solving problems and building things through code. Programming isn&apos;t just my
                profession—it&apos;s my passion. I enjoy exploring new technologies, and enhancing my skills.
              </p>
            </div>
          </div>
        </div>

        <div className="xl:col-span-1 xl:row-span-2">
          <div className="grid-container">
            <img
              src="assets/grid4.png"
              alt="grid-4"
              className="w-full md:h-[126px] sm:h-[276px] h-fit object-cover sm:object-top"
            />

            <div className="space-y-2">
              <p className="grid-subtext text-center">Contact me</p>
              <button type="button" className="copy-container mx-auto" onClick={handleCopy} aria-label="Copy email address">
                <img src={copyStatus === 'Email copied.' ? 'assets/tick.svg' : 'assets/copy.svg'} alt="" />
                <span className="lg:text-2xl md:text-xl font-medium text-gray_gradient text-white">contact@arnobmahmud.com</span>
              </button>
              <p role="status" className="text-center text-white-600">{copyStatus}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
