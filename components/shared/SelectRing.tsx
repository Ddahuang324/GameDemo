import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const SelectRing: React.FC<{ isSelected: boolean; color: string }> = ({ isSelected, color }) => {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ref.current && isSelected) {
      ref.current.rotation.z -= 0.01;
      const s = 1 + Math.sin(state.clock.elapsedTime * 4) * 0.1;
      ref.current.scale.set(s, s, s);
    }
  });

  if (!isSelected) return null;

  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.5, 0]}>
      <ringGeometry args={[4.8, 5.7, 32]} />
      <meshBasicMaterial color={color} transparent opacity={0.6} />
    </mesh>
  );
};
