import React, { useEffect, useState } from 'react';
import { AppWrap } from '../../wrapper';
import { images } from '../../constants';
import Reveal from '../../components/Reveal';
import useAutoMotion from '../../hooks/useAutoMotion';
import './Header.scss';

const portraits = ['/images/hero-1.webp', '/images/hero-2.webp', '/images/hero-3.webp'];
const roles = ['Web Developer', 'Freelancer'];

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
            <span aria-hidden="true">👋</span>
            <div style={{ marginLeft: 20 }}><p className="p-text">Hello, I am</p><h1 className="head-text">John Doe</h1></div>
          </Reveal>
          <Reveal className="tag-cmp app__flex" direction="up" index={1}>
            <p className="p-text hero-role" key={auto.reduced ? roles[0] : roles[index % roles.length]}>{auto.reduced ? roles[0] : roles[index % roles.length]}</p>
            <p className="p-text">Creative frontend experiences</p>
          </Reveal>
        </div>
      </div>
      <div className="app__header-img">
        <img src={images.circle} alt="" className="overlay_circle" />
        <div className="hero-portrait" onPointerEnter={auto.interaction.onPointerEnter} onPointerLeave={auto.interaction.onPointerLeave}>
          {portraits.map((portrait, idx) => <img key={portrait} src={portrait} alt={idx === index ? 'Fictional developer portrait' : ''} aria-hidden={idx !== index} className={idx === index ? 'hero-portrait-active' : ''} />)}
        </div>
        {!auto.reduced && (
          <button type="button" className="motion-toggle hero-motion-toggle" onFocus={auto.interaction.onFocusCapture} onBlur={auto.interaction.onBlurCapture} onClick={() => auto.setPaused(!auto.paused)}>
            {auto.paused ? 'Play portraits' : 'Pause portraits'}
          </button>
        )}
      </div>
      <div className="app__header-circles">
        {[images.flutter, images.redux, images.sass].map((circle, idx) => (
          <Reveal className="circle-cmp app__flex" key={circle} index={idx} direction="right"><img src={circle} alt="" /></Reveal>
        ))}
      </div>
    </div>
  );
};

export default AppWrap(Header, 'home');
