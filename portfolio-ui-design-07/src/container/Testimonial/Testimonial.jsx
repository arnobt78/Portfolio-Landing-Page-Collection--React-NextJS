import React, { useState, useEffect } from 'react';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';
import { AppWrap, MotionWrap } from '../../wrapper';
import { urlFor, client } from '../../client';
import Reveal from '../../components/Reveal';
import useAutoMotion from '../../hooks/useAutoMotion';
import './Testimonial.scss';

const Testimonial = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [testimonials, setTestimonials] = useState([]);
  const [brands, setBrands] = useState([]);
  const [announcement, setAnnouncement] = useState('');
  const auto = useAutoMotion();
  useEffect(() => {
    client.fetch('*[_type == "testimonials"]').then(setTestimonials);
    client.fetch('*[_type == "brands"]').then(setBrands);
  }, []);
  useEffect(() => {
    if (!auto.running || testimonials.length < 2) return undefined;
    const timer = window.setTimeout(() => setCurrentIndex((index) => (index + 1) % testimonials.length), 4000);
    return () => window.clearTimeout(timer);
  }, [auto.running, currentIndex, testimonials.length]);
  const select = (index) => {
    const next = (index + testimonials.length) % testimonials.length;
    setCurrentIndex(next);
    setAnnouncement(`Testimonial ${next + 1} of ${testimonials.length}: ${testimonials[next].name}`);
  };

  return (
    <div ref={auto.ref} className="testimonial-stage">
      <Reveal><h2 className="head-text">Kind words from <span>collaborators</span></h2></Reveal>
      {testimonials.length > 0 && (
        <div
          className="testimonial-controls"
          onPointerEnter={auto.interaction.onPointerEnter}
          onPointerLeave={auto.interaction.onPointerLeave}
          onFocusCapture={auto.interaction.onFocusCapture}
          onPointerDownCapture={auto.interaction.onPointerDownCapture}
          onKeyDownCapture={auto.interaction.onKeyDownCapture}
          onBlurCapture={auto.interaction.onBlurCapture}
          onTouchStart={auto.interaction.onTouchStart}
        >
          <Reveal className="app__testimonial-item app__flex" index={1}>
            <div className="testimonial-stack" aria-live="off">
              {testimonials.map((item, index) => (
                <div key={item.name} aria-hidden={index !== currentIndex} className={`testimonial-slide ${index === currentIndex ? 'testimonial-slide-active' : 'testimonial-slide-hidden'}`}>
                  {index === currentIndex ? <img src={urlFor(item.imgurl)} alt="" onError={(event) => { event.currentTarget.style.setProperty('visibility', 'hidden'); }} /> : <span className="testimonial-avatar-placeholder" />}
                  <div className="app__testimonial-content"><p className="p-text">{item.feedback}</p><div><h4 className="bold-text">{item.name}</h4><h5 className="p-text">{item.company}</h5></div></div>
                </div>
              ))}
            </div>
          </Reveal>
          <div className="app__testimonial-btns app__flex">
            <button type="button" aria-label="Previous testimonial" className="app__flex" onClick={() => select(currentIndex - 1)}><HiChevronLeft /></button>
            {!auto.reduced && <button type="button" className="motion-toggle testimonial-pause" onClick={() => auto.setPaused(!auto.paused)}>{auto.paused ? 'Play testimonials' : 'Pause testimonials'}</button>}
            <button type="button" aria-label="Next testimonial" className="app__flex" onClick={() => select(currentIndex + 1)}><HiChevronRight /></button>
          </div>
          <p className="visually-hidden" role="status">{announcement}</p>
        </div>
      )}
      <div className="app__testimonial-brands app__flex">
        {brands.map((brand, index) => (
          <Reveal index={index} key={brand._id || brand.name}>
            <img src={urlFor(brand.imgUrl)} alt={brand.name} onError={(event) => { event.currentTarget.setAttribute('hidden', ''); event.currentTarget.nextElementSibling.removeAttribute('hidden'); }} />
            <span className="brand-fallback" hidden>{brand.name}</span>
          </Reveal>
        ))}
      </div>
    </div>
  );
};

export default AppWrap(MotionWrap(Testimonial, 'app__testimonial'), 'testimonial', 'app__primarybg');
