import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { easing } from 'maath';
import useReducedMotion from '../hooks/useReducedMotion.js';

// A slow turn keeps the desk alive; dragging gives visitors direct control.
const HeroCamera = ({ children }) => {
  const group = useRef();
  const drag = useRef(null);
  const reduced = useReducedMotion();
  const eventSource = useThree((state) => state.events.connected);
  useEffect(() => {
    if (!eventSource) return;
    const endDrag = () => { drag.current = null; };
    eventSource.addEventListener('pointercancel', endDrag);
    eventSource.addEventListener('lostpointercapture', endDrag);
    return () => {
      eventSource.removeEventListener('pointercancel', endDrag);
      eventSource.removeEventListener('lostpointercapture', endDrag);
    };
  }, [eventSource]);
  useFrame((state, delta) => {
    easing.damp3(state.camera.position, [0, 0, 20], 0.25, delta);
    if (!reduced && drag.current === null) group.current.rotation.y += Math.min(delta, 0.05) * 0.12;
  });
  return <group ref={group}
    onPointerDown={(event) => { event.stopPropagation(); drag.current = event.clientX; event.target.setPointerCapture(event.pointerId); }}
    onPointerMove={(event) => { if (drag.current !== null) { group.current.rotation.y += (event.clientX - drag.current) * 0.01; drag.current = event.clientX; } }}
    onPointerUp={(event) => { drag.current = null; event.target.releasePointerCapture(event.pointerId); }}>
    {children}
  </group>;
};
export default HeroCamera;
