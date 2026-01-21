import React from 'react';
import { BuildingMaterial } from '../shared/BuildingMaterial';

export const TownModel: React.FC<{ color: string; isHovered: boolean }> = ({ color, isHovered }) => (
  <group>
    <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[1.8, 2.0, 0.8, 6]} />
      <BuildingMaterial color="#a8a29e" />
    </mesh>

    <mesh position={[0, 0.4, 1.8]} castShadow>
      <boxGeometry args={[0.6, 0.8, 0.4]} />
      <BuildingMaterial color="#78716c" />
    </mesh>

    <mesh position={[0, 1.2, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.0, 1.4, 1.0]} />
      <BuildingMaterial color="#e7e5e4" />
    </mesh>
    <mesh position={[0, 2.0, 0]} castShadow>
      <coneGeometry args={[0.8, 0.8, 4]} />
      <BuildingMaterial color={color} />
    </mesh>

    {[0, 60, 120, 180, 240, 300].map((deg) => {
      const rad = deg * Math.PI / 180;
      return (
        <mesh key={deg} position={[Math.cos(rad) * 1.3, 0.3, Math.sin(rad) * 1.3]} castShadow>
          <boxGeometry args={[0.4, 0.6, 0.4]} />
          <BuildingMaterial color="#d6d3d1" />
        </mesh>
      );
    })}
  </group>
);
