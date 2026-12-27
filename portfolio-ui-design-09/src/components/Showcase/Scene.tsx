'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group } from 'three';

function Sculpture() {
  const sculpture = useRef<Group>(null);
  useFrame(({ clock, pointer }, delta) => {
    if (!sculpture.current) return;
    const amount = Math.min(delta * 2, 1);
    sculpture.current.rotation.x += (pointer.y * .2 - sculpture.current.rotation.x) * amount;
    sculpture.current.rotation.y += (pointer.x * .25 + clock.elapsedTime * .12 - sculpture.current.rotation.y) * amount;
  });
  return (
    <group ref={sculpture}>
      <mesh rotation={[.4, .2, 0]}>
        <icosahedronGeometry args={[1.05, 2]} />
        <meshStandardMaterial color="#9d85ff" metalness={.6} roughness={.25} wireframe />
      </mesh>
      {[0, 1, 2].map((index) => <mesh key={index} rotation={[index * 1.05, index * .7, index * .55]}>
        <torusGeometry args={[1.45 + index * .12, .012, 8, 100]} />
        <meshStandardMaterial color={index === 1 ? '#66def1' : '#ac93ff'} emissive={index === 1 ? '#185b73' : '#4b3887'} />
      </mesh>)}
      <mesh><icosahedronGeometry args={[.45, 1]} /><meshStandardMaterial color="#b4a4ff" metalness={.8} roughness={.2} /></mesh>
    </group>
  );
}

export default function Scene() {
  return <Canvas camera={{ position: [0, 0, 5], fov: 40 }} dpr={[1, 1.4]} gl={{ alpha: true, antialias: true }} style={{ touchAction: 'pan-y' }}>
    <ambientLight intensity={1.3} /><pointLight position={[3, 4, 5]} intensity={35} color="#91dfff" /><pointLight position={[-3, -2, 2]} intensity={20} color="#ae8dff" />
    <Sculpture />
  </Canvas>;
}
