import React, { useMemo } from 'react';
import * as THREE from 'three';
import { getTerrainHeight } from '../../utils/terrain';

export const Terrain: React.FC = () => {
  const geometry = useMemo(() => {
    const geom = new THREE.PlaneGeometry(500, 500, 256, 256);
    const count = geom.attributes.position.count;
    const colors = new Float32Array(count * 3);
    const posAttribute = geom.attributes.position;

    const cDeepGreen = new THREE.Color('#1a4d2e');
    const cGrass = new THREE.Color('#4f772d');
    const cLightGrass = new THREE.Color('#90a955');
    const cRock = new THREE.Color('#78716c');
    const cSnow = new THREE.Color('#e5e7eb');

    for (let i = 0; i < count; i++) {
      const x = posAttribute.getX(i);
      const y = posAttribute.getY(i);
      const h = getTerrainHeight(x, -y);

      posAttribute.setZ(i, h);

      let color = cDeepGreen.clone();

      if (h > 14) color = cSnow.clone();
      else if (h > 10) color.lerpColors(cRock, cSnow, (h - 10) / 4);
      else if (h > 6) color.lerpColors(cLightGrass, cRock, (h - 6) / 4);
      else if (h > -2) color.lerpColors(cGrass, cLightGrass, (h + 2) / 8);
      else color.lerpColors(cDeepGreen, cGrass, (h + 10) / 8);

      color.offsetHSL(0, 0, (Math.random() - 0.5) * 0.04);

      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geom.computeVertexNormals();
    return geom;
  }, []);

  return (
    <mesh geometry={geometry} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <meshStandardMaterial vertexColors flatShading roughness={0.8} metalness={0.1} />
    </mesh>
  );
};
