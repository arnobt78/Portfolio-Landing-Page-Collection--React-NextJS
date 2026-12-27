'use client';

import dynamic from 'next/dynamic';
import { Component, useEffect, useRef, useState, type ReactNode } from 'react';

const Scene = dynamic(() => import('./Scene'), { ssr: false });

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function SceneGate() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [reduce, setReduce] = useState(true);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduce(media.matches);
    update();
    media.addEventListener('change', update);
    const node = ref.current;
    if (!node) return () => media.removeEventListener('change', update);
    if (!('IntersectionObserver' in window)) return () => media.removeEventListener('change', update);
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { rootMargin: '100px' });
    observer.observe(node);
    return () => { observer.disconnect(); media.removeEventListener('change', update); };
  }, []);

  return <div ref={ref} className="scene-layer" aria-hidden="true">{active && !reduce && <SceneBoundary><Scene /></SceneBoundary>}</div>;
}
