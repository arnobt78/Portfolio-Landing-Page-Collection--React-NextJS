import React, { useState, useEffect } from 'react';
import { AiFillEye, AiFillGithub } from 'react-icons/ai';
import { motion } from 'framer-motion';

import { AppWrap, MotionWrap } from '../../wrapper';
import { urlFor, client } from '../../client';
import './Work.scss';
import Reveal from '../../components/Reveal';
import useAutoMotion from '../../hooks/useAutoMotion';
import { images } from '../../constants';

// Portfolio section: filters the local demo works without delayed state.
const sequence = ['Web App', 'Mobile App', 'React JS', 'All'];
const Work = () => {
  const [works, setWorks] = useState([]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [manualSelection, setManualSelection] = useState(false);
  const auto = useAutoMotion('#work');
  useEffect(() => {
    const query = '*[_type == "works"]';
    client.fetch(query).then((data) => {
      setWorks(data);
    });
  }, []);

  useEffect(() => {
    if (!auto.inView) setManualSelection(false);
  }, [auto.inView]);

  useEffect(() => {
    if (!auto.running || manualSelection) return undefined;
    const timer = window.setTimeout(() => setActiveFilter((current) => sequence[(sequence.indexOf(current) + 1) % sequence.length]), 4000);
    return () => window.clearTimeout(timer);
  }, [auto.running, manualSelection, activeFilter]);

  // Derive the visible cards from the selected filter to avoid stale delayed updates.
  const filterWork = activeFilter === 'All'
    ? works : works.filter((work) => work.tags.includes(activeFilter));

  return (
    <div
      ref={auto.ref}
      className="app__work-stage"
      onFocusCapture={auto.interaction.onFocusCapture}
      onPointerDownCapture={auto.interaction.onPointerDownCapture}
      onKeyDownCapture={auto.interaction.onKeyDownCapture}
      onBlurCapture={auto.interaction.onBlurCapture}
      onTouchStart={auto.interaction.onTouchStart}
    >
      <Reveal><h2 className="head-text">My Creative <span>Portfolio</span> Section</h2></Reveal>

      {/* Filter buttons: active class highlights selected; click filters works by work.tags. */}
      <div className="app__work-filter">
        {['UI/UX', 'Web App', 'Mobile App', 'React JS', 'All'].map((item, index) => (
          <motion.button
            type="button"
            key={item}
            initial={false}
            whileInView={auto.reduced || !window.IntersectionObserver ? undefined : { opacity: [0, 1], y: [12, 0] }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
            onClick={() => { setActiveFilter(item); setManualSelection(true); }}
            aria-pressed={activeFilter === item}
            className={`app__work-filter-item app__flex p-text ${activeFilter === item ? 'item-active' : ''}`}
          >
            {item}
          </motion.button>
        ))}
      </div>

      {/* The invisible full grid reserves its responsive height for every filter. */}
      <div className="work-grid-stack">
        <div className="app__work-portfolio work-grid-sizer" aria-hidden="true">
          {works.map((work) => (
            <div className="app__work-item app__flex" key={work.title}>
              <div className="app__work-img" />
              <div className="app__work-content app__flex">
                <h4 className="bold-text">{work.title}</h4>
                <p className="p-text" style={{ marginTop: 10 }}>{work.description}</p>
              </div>
            </div>
          ))}
        </div>
        <motion.div
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delayChildren: 0.5 }}
          className="app__work-portfolio"
        >
          {filterWork.map((work, index) => (
            <Reveal className="app__work-item app__flex" key={work.title} index={index} direction={index % 2 ? 'right' : 'left'} onPointerEnter={auto.interaction.onPointerEnter} onPointerLeave={auto.interaction.onPointerLeave}>
              <div
                className="app__work-img app__flex"
              >
                <img src={urlFor(work.imgUrl)} alt={work.title} onError={(event) => { if (event.currentTarget.getAttribute('src') !== images.about02) event.currentTarget.setAttribute('src', images.about02); }} />

                <div
                  className="app__work-hover app__flex"
                >
                  <a href={work.projectLink} target="_blank" rel="noreferrer" aria-label={`View ${work.title}`}>

                    <motion.div
                      whileInView={auto.reduced || !window.IntersectionObserver ? undefined : { scale: [0, 1] }}
                      whileHover={auto.reduced ? undefined : { scale: [1, 0.90] }}
                      transition={{ duration: 0.25 }}
                      className="app__flex"
                    >
                      <AiFillEye />
                    </motion.div>
                  </a>
                  <a href={work.codeLink} target="_blank" rel="noreferrer" aria-label={`View ${work.title} source code`}>
                    <motion.div
                      whileInView={auto.reduced || !window.IntersectionObserver ? undefined : { scale: [0, 1] }}
                      whileHover={auto.reduced ? undefined : { scale: [1, 0.90] }}
                      transition={{ duration: 0.25 }}
                      className="app__flex"
                    >
                      <AiFillGithub />
                    </motion.div>
                  </a>
                </div>
              </div>

              <div className="app__work-content app__flex">
                <h4 className="bold-text">{work.title}</h4>
                <p className="p-text" style={{ marginTop: 10 }}>{work.description}</p>

                <div className="app__work-tag app__flex">
                  <p className="p-text">{work.tags[0]}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default AppWrap(
  MotionWrap(Work, 'app__works'),
  'work',
  'app__primarybg',
);
