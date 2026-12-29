import React, { useEffect, useRef, useState } from 'react';
import { HiMenuAlt4, HiX } from 'react-icons/hi';
import { motion } from 'framer-motion';
import { useMotionPreference } from '../../hooks/useMotionPreference';

import './Navbar.scss';

// Top bar: logo + desktop nav links; on small screens, hamburger opens a slide-in menu with same #hash links.
const Navbar = () => {
  const [toggle, setToggle] = useState(false);
  const menuButtonRef = useRef(null);
  const reduced = useMotionPreference();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => {
      const hero = document.getElementById('home');
      setScrolled(Boolean(hero && hero.getBoundingClientRect().bottom <= 80));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <motion.nav className={`app__navbar ${scrolled ? 'app__navbar--scrolled' : ''}`} initial={false} animate={reduced ? undefined : { opacity: [0, 1], y: [-12, 0] }} transition={{ duration: 0.45, ease: 'easeInOut' }}>
      <div className="app__navbar-logo">
        <a href="#home" aria-label="Go to home">LOGO<span>.</span></a>
      </div>
      {/* Anchor links scroll to sections by id (e.g. #about). Must match section ids from AppWrap. */}
      <ul className="app__navbar-links">
        {['home', 'about', 'work', 'skills', 'contact'].map((item, index) => (
          <motion.li className="app__flex p-text" key={`link-${item}`} initial={false} animate={reduced ? undefined : { opacity: [0, 1], y: [-6, 0] }} transition={{ duration: 0.4, delay: index * 0.06 }}>
            <div />
            <a href={`#${item}`}>{item}</a>
          </motion.li>
        ))}
      </ul>

      {/* Mobile: hamburger (HiMenuAlt4) toggles overlay; HiX closes; links close menu on click. */}
      <div className="app__navbar-menu">
        <button ref={menuButtonRef} type="button" aria-label="Open navigation" aria-expanded={toggle} aria-controls="mobile-navigation" className="app__navbar-toggle" onClick={() => setToggle(true)}>
          <HiMenuAlt4 />
        </button>

        {toggle && (
          <motion.div
            id="mobile-navigation"
            initial={false}
            animate={reduced ? undefined : { x: [300, 0] }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
          >
            <button type="button" aria-label="Close navigation" className="app__navbar-close" onClick={() => { setToggle(false); menuButtonRef.current?.focus(); }}><HiX /></button>
            <ul>
              {['home', 'about', 'work', 'skills', 'contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item}`} onClick={() => setToggle(false)}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;
