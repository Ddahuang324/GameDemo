import React from 'react';
import { BuildingMaterial } from '../shared/BuildingMaterial';

export const VillageModel: React.FC<{ color: string; isHovered: boolean }> = ({ color, isHovered }) => (
  <group>
    <group position={[-0.4, 0, -0.3]}>
      <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.5, 0.5, 0.5]} />
        <BuildingMaterial color="#d4b483" />
      </mesh>
      <mesh position={[0, 0.6, 0]} castShadow>
        <coneGeometry args={[0.4, 0.4, 4]} />
        <BuildingMaterial color="#8c6a4a" />
      </mesh>
    </group>

    <group position={[0.4, 0, 0.2]}>
      <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.45, 0.5, 0.45]} />
        <BuildingMaterial color="#d4b483" />
      </mesh>
      <mesh position={[0, 0.6, 0]} castShadow>
        <coneGeometry args={[0.35, 0.4, 4]} />
        <BuildingMaterial color="#8c6a4a" />
      </mesh>
    </group>

    <group position={[0, 0, 0.5]}>
      <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.3, 0.4, 0.3]} />
        <BuildingMaterial color="#d4b483" />
      </mesh>
      <mesh position={[0, 0.5, 0]} castShadow>
        <coneGeometry args={[0.25, 0.3, 4]} />
        <BuildingMaterial color="#8c6a4a" />
      </mesh>
    </group>

    <mesh position={[0, 1.2, 0]}>
      <octahedronGeometry args={[0.15]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={isHovered ? 1.0 : 0.2} />
    </mesh>
  </group>
);
