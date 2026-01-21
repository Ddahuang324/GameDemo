import React, { useMemo } from 'react';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import { EntityData } from '../../types';
import { getConvexHull } from '../../utils/geometry';
import { getTerrainHeight } from '../../utils/terrain';

interface KingdomBoundaryProps {
  entities: EntityData[];
  color: string;
}

export const KingdomBoundary: React.FC<KingdomBoundaryProps> = ({ entities, color }) => {
  const hullPoints = useMemo(() => {
    const padding = 30;
    const cloud: {x: number, z: number}[] = [];

    entities.forEach(e => {
      cloud.push({ x: e.position.x + padding, z: e.position.z + padding });
      cloud.push({ x: e.position.x - padding, z: e.position.z - padding });
      cloud.push({ x: e.position.x + padding, z: e.position.z - padding });
      cloud.push({ x: e.position.x - padding, z: e.position.z + padding });
      cloud.push({ x: e.position.x + padding, z: e.position.z });
      cloud.push({ x: e.position.x - padding, z: e.position.z });
      cloud.push({ x: e.position.x, z: e.position.z + padding });
      cloud.push({ x: e.position.x, z: e.position.z - padding });
    });

    return getConvexHull(cloud);
  }, [entities]);

  const linePoints = useMemo(() => {
    if (hullPoints.length < 3) return [];

    const closedHull = [...hullPoints, hullPoints[0]];
    const points3D: THREE.Vector3[] = [];

    for (let i = 0; i < closedHull.length - 1; i++) {
      const start = closedHull[i];
      const end = closedHull[i+1];
      const dist = Math.sqrt(Math.pow(end.x - start.x, 2) + Math.pow(end.z - start.z, 2));
      const segments = Math.max(2, Math.floor(dist / 4));

      for (let j = 0; j < segments; j++) {
        const t = j / segments;
        const x = THREE.MathUtils.lerp(start.x, end.x, t);
        const z = THREE.MathUtils.lerp(start.z, end.z, t);
        const y = getTerrainHeight(x, z) + 0.8;
        points3D.push(new THREE.Vector3(x, y, z));
      }
    }

    const last = closedHull[closedHull.length - 1];
    points3D.push(new THREE.Vector3(last.x, getTerrainHeight(last.x, last.z) + 0.8, last.z));

    return points3D;
  }, [hullPoints]);

  return (
    <Line
      points={linePoints}
      color={color}
      lineWidth={3}
      dashed={true}
      dashScale={1}
      dashSize={3}
      gapSize={2}
      opacity={0.7}
      transparent
      polygonOffset
      polygonOffsetFactor={-1}
    />
  );
};
