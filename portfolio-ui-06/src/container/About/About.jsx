import React, { useState, useEffect } from 'react';
import Reveal from '../../components/Reveal';
import { images } from '../../constants';

import { AppWrap, MotionWrap } from '../../wrapper';
import './About.scss';
import { urlFor, client } from '../../client';

// About section: fetches about cards from client (mock data), renders cards with staggered viewport entrances.
const About = () => {
  const [abouts, setAbouts] = useState([]);

  useEffect(() => {
    const query = '*[_type == "abouts"]';
    client.fetch(query).then((data) => {
      setAbouts(data);
    });
  }, []);

  return (
    <>
      <Reveal><h2 className="head-text">I Know that <span>Good Design</span> <br />means <span>Good Business</span></h2></Reveal>

      <div className="app__profiles">
        {abouts.map((about, index) => (
          <Reveal className="app__profile-item" key={about.title} index={index} direction={index % 2 ? 'right' : 'left'}>
            <Reveal className="about-image" index={0}><img src={urlFor(about.imgUrl)} alt={about.title} onError={(event) => { if (event.currentTarget.getAttribute('src') !== images.about01) event.currentTarget.setAttribute('src', images.about01); }} /></Reveal>
            <Reveal index={1}><h3 className="bold-text" style={{ marginTop: 20 }}>{about.title}</h3></Reveal>
            <Reveal index={2}><p className="p-text" style={{ marginTop: 10 }}>{about.description}</p></Reveal>
          </Reveal>
        ))}
      </div>
    </>
  );
};

// Compose shared section layout with the about navigation anchor.
export default AppWrap(
  MotionWrap(About, 'app__about'),
  'about',
  'app__whitebg',
);
