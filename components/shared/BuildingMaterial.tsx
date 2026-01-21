import React from 'react';

export const BuildingMaterial: React.FC<{ color: string }> = ({ color }) => (
  <meshStandardMaterial color={color} flatShading roughness={0.7} metalness={0.1} />
);
