import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import useReducedMotion from '../hooks/useReducedMotion.js';

// Lightweight procedural geometry avoids another model download and responds to the experience cards.
export default function CodingRobot({ animationName }) {
  const leftArm = useRef();
  const rightArm = useRef();
  const head = useRef();
  const reduced = useReducedMotion();
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const movement = reduced ? 0 : Math.sin(t * 2) * 0.12;
    head.current.rotation.z = movement * 0.4;
    leftArm.current.rotation.z = animationName === 'victory' ? -1.6 : animationName === 'clapping' ? -0.75 + movement : -0.12 + movement;
    rightArm.current.rotation.z = animationName === 'salute' ? 1.8 : animationName === 'victory' ? 1.6 : animationName === 'clapping' ? 0.75 - movement : 0.12 - movement;
  });
  return <group position={[0, -1.5, 0]}>
    <group ref={head} position={[0, 2.8, 0]}>
      <mesh><boxGeometry args={[1.45, 1.05, 0.85]} /><meshStandardMaterial color="#8999bc" metalness={0.55} roughness={0.32} /></mesh>
      <mesh position={[0, 0, 0.44]}><boxGeometry args={[1.15, 0.72, 0.04]} /><meshStandardMaterial color="#101a31" /></mesh>
      {[-0.3, 0.3].map((x) => <mesh key={x} position={[x, 0.06, 0.47]}><sphereGeometry args={[0.1, 16, 16]} /><meshStandardMaterial color="#6eecff" emissive="#1fbad0" emissiveIntensity={2} /></mesh>)}
      <mesh position={[0, 0.7, 0]}><sphereGeometry args={[0.12, 16, 16]} /><meshStandardMaterial color="#7fe8ff" emissive="#238ca4" /></mesh>
    </group>
    <mesh position={[0, 1.75, 0]}><boxGeometry args={[1.3, 1.35, 0.7]} /><meshStandardMaterial color="#4a5d81" metalness={0.45} roughness={0.4} /></mesh>
    <mesh position={[0, 1.8, 0.37]}><boxGeometry args={[0.75, 0.45, 0.05]} /><meshStandardMaterial color="#36bbd4" emissive="#075c78" emissiveIntensity={1.5} /></mesh>
    {[-1, 1].map((side) => <group key={side} ref={side < 0 ? leftArm : rightArm} position={[side * 0.8, 2.25, 0]}><mesh position={[side * 0.15, -0.55, 0]}><boxGeometry args={[0.3, 1.15, 0.35]} /><meshStandardMaterial color="#8999bc" metalness={0.5} /></mesh></group>)}
    {[-0.36, 0.36].map((x) => <mesh key={x} position={[x, 0.65, 0]}><boxGeometry args={[0.4, 1, 0.5]} /><meshStandardMaterial color="#677a9a" metalness={0.5} /></mesh>)}
  </group>;
}
