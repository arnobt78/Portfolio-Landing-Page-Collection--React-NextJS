import React from 'react';
import { MotionConfig } from 'framer-motion';
import { MotionPreferenceProvider, useMotionPreference } from './hooks/useMotionPreference';

import { About, Footer, Header, Skills, Testimonial, Work } from './container';
import { Navbar } from './components';
import './App.scss';

// Main app layout: fixed navbar + scrollable sections (each section has its own id for #hash navigation).
const AppContent = () => {
  const reduced = useMotionPreference();
  return (
    <MotionConfig reducedMotion={reduced ? 'always' : 'never'}>
      <div className="app">
        <Navbar />
        <Header />
        <About />
        <Work />
        <Skills />
        <Testimonial />
        <Footer />
      </div>
    </MotionConfig>
  );
};

const App = () => <MotionPreferenceProvider><AppContent /></MotionPreferenceProvider>;

export default App;
