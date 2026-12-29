import React, { useEffect, useState } from 'react';
import { FiCode, FiLayers, FiSmartphone } from 'react-icons/fi';
import { AppWrap } from '../../wrapper';
import { images } from '../../constants';
import Reveal from '../../components/Reveal';
import useAutoMotion from '../../hooks/useAutoMotion';
import './Header.scss';

const portraits = ['/images/hero-1.webp', '/images/hero-2.webp', '/images/hero-3.webp'];
const roles = ['Web Developer', 'Frontend Developer', 'Creative Builder'];
const descriptions = ['Creative frontend experiences', 'Thoughtful digital interfaces', 'Responsive web solutions'];
const highlights = ['Responsive by design', 'Design with purpose', 'Built for the web'];

const Header = () => {
  const [index, setIndex] = useState(0);
  const auto = useAutoMotion();
  useEffect(() => {
    if (!auto.running) return undefined;
    const timer = window.setTimeout(() => setIndex((current) => (current + 1) % portraits.length), 3000);
    return () => window.clearTimeout(timer);
  }, [auto.running, index]);

  return (
    <div className="app__header app__flex" ref={auto.ref}>
      <div className="app__header-info">
        <div className="app__header-badge">
          <Reveal className="badge-cmp app__flex" direction="left">
            <span aria-hidden="true" className="hero-wave" key={auto.reduced ? 'still' : index}>👋</span>
            <div style={{ marginLeft: 20 }}><p className="p-text">Hello, I am</p><h1 className="head-text">John <span>Doe</span></h1></div>
          </Reveal>
          <div className="hero-role-group" aria-live="off">
            <p className="p-text hero-role hero-role-title" key={`role-${auto.reduced ? 0 : index}`}><FiCode aria-hidden="true" />{auto.reduced ? roles[0] : roles[index % roles.length]}</p>
            <p className="p-text hero-role hero-role-description" key={`description-${auto.reduced ? 0 : index}`}><FiLayers aria-hidden="true" />{auto.reduced ? descriptions[0] : descriptions[index % descriptions.length]}</p>
            <p className="p-text hero-role hero-role-highlight" key={`highlight-${auto.reduced ? 0 : index}`}><FiSmartphone aria-hidden="true" />{auto.reduced ? highlights[0] : highlights[index % highlights.length]}</p>
          </div>
        </div>
      </div>
      <div className="app__header-img">
        <img src={images.circle} alt="" className="overlay_circle" />
        <div className="hero-portrait" onPointerEnter={auto.interaction.onPointerEnter} onPointerLeave={auto.interaction.onPointerLeave}>
          {portraits.map((portrait, idx) => <img key={portrait} src={portrait} alt={idx === index ? 'Fictional developer portrait' : ''} aria-hidden={idx !== index} className={idx === index ? 'hero-portrait-active' : ''} />)}
        </div>
      </div>
      <div className="app__header-circles">
        {[images.flutter, images.redux, images.sass].map((circle, idx) => (
          <Reveal className="circle-cmp app__flex" key={circle} index={idx} direction="right"><img src={circle} alt="" /></Reveal>
        ))}
        <Reveal className="circle-cmp app__flex" index={3} direction="right"><img src={images.react} alt="" /></Reveal>
        <Reveal className="circle-cmp app__flex hero-code-icon" index={4} direction="right"><FiCode aria-hidden="true" /></Reveal>
      </div>
    </div>
  );
};

export default AppWrap(Header, 'home');
