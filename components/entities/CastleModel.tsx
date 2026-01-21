import React from 'react';
import { BuildingMaterial } from '../shared/BuildingMaterial';

export const CastleModel: React.FC<{ color: string; isHovered: boolean }> = ({ color, isHovered }) => (
  <group>
    <mesh position={[0, 0.2, 0]} receiveShadow>
      <cylinderGeometry args={[1.2, 1.4, 0.4, 7]} />
      <BuildingMaterial color="#57534e" />
    </mesh>

    <mesh position={[0, 1.0, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.9, 1.4, 0.9]} />
      <BuildingMaterial color="#78716c" />
    </mesh>

    {[45, 135, 225, 315].map((deg) => {
      const rad = deg * Math.PI / 180;
      const x = Math.cos(rad) * 0.6;
      const z = Math.sin(rad) * 0.6;
      return (
        <group key={deg} position={[x, 0.4, z]}>
          <mesh position={[0, 0.6, 0]} castShadow>
            <cylinderGeometry args={[0.25, 0.3, 1.2, 6]} />
            <BuildingMaterial color="#57534e" />
          </mesh>
          <mesh position={[0, 1.3, 0]} castShadow>
            <coneGeometry args={[0.3, 0.5, 6]} />
            <BuildingMaterial color={color} />
          </mesh>
        </group>
      );
    })}

    <mesh position={[0, 1.8, 0]}>
      <boxGeometry args={[0.05, 0.8, 0.05]} />
      <meshStandardMaterial color="#444" />
    </mesh>
    <mesh position={[0.2, 2.1, 0]} rotation={[0, 0, -0.2]}>
      <boxGeometry args={[0.4, 0.25, 0.05]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.2} />
    </mesh>
  </group>
);
