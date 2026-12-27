'use client';

import { useEffect, useRef, useState } from 'react';

const phrases = ['DESIGN WITH INTENTION', 'BUILD WITH CURIOSITY', 'MAKE IT FEEL ALIVE'];

export default function Ticker() {
  const container = useRef<HTMLDivElement>(null);
  const cycle = useRef<HTMLSpanElement>(null);
  const [repetitions, setRepetitions] = useState(8);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const node = container.current;
    const sample = cycle.current;
    if (!node || !sample) return;
    const update = () => {
      const cycleWidth = sample.getBoundingClientRect().width;
      if (!cycleWidth) return;
      node.style.setProperty('--ticker-distance', `${cycleWidth}px`);
      setRepetitions(Math.max(1, Math.ceil(node.clientWidth / cycleWidth)));
      setReady(true);
    };
    const observer = 'ResizeObserver' in window ? new ResizeObserver(update) : null;
    observer?.observe(node);
    observer?.observe(sample);
    window.addEventListener('resize', update);
    const frame = window.requestAnimationFrame(update);
    return () => { observer?.disconnect(); window.removeEventListener('resize', update); window.cancelAnimationFrame(frame); };
  }, []);

  return <div ref={container} className="ticker" tabIndex={0} role="group" aria-label="Decorative scrolling text; focus to pause">
    <div className="ticker-track" data-ready={ready} aria-hidden="true">
      {[0, 1].map((copy) => <div className="ticker-segment" key={copy}>
        {Array.from({ length: repetitions }, (_, index) => <span className="ticker-cycle" key={index} ref={copy === 0 && index === 0 ? cycle : undefined}>
          {phrases.map((phrase) => <span className="ticker-item" key={phrase}>{phrase}<span className="ticker-separator">✳</span></span>)}
        </span>)}
      </div>)}
    </div>
  </div>;
}
