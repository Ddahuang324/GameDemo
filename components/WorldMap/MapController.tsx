import React, { useRef, useState, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

export const MapController: React.FC = () => {
  const { camera } = useThree();
  const controlsRef = useRef<any>(null);
  const [move, setMove] = useState({ w: false, s: false, a: false, d: false });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key.toLowerCase()) {
        case 'w': setMove(m => ({ ...m, w: true })); break;
        case 's': setMove(m => ({ ...m, s: true })); break;
        case 'a': setMove(m => ({ ...m, a: true })); break;
        case 'd': setMove(m => ({ ...m, d: true })); break;
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      switch (e.key.toLowerCase()) {
        case 'w': setMove(m => ({ ...m, w: false })); break;
        case 's': setMove(m => ({ ...m, s: false })); break;
        case 'a': setMove(m => ({ ...m, a: false })); break;
        case 'd': setMove(m => ({ ...m, d: false })); break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  useFrame((_, delta) => {
    if (!controlsRef.current) return;

    const { w, s, a, d } = move;
    if (!w && !s && !a && !d) return;

    const moveSpeed = 80 * delta;

    const forward = new THREE.Vector3(0, 0, -1);
    forward.applyQuaternion(camera.quaternion);
    forward.y = 0;
    forward.normalize();

    const right = new THREE.Vector3(1, 0, 0);
    right.applyQuaternion(camera.quaternion);
    right.y = 0;
    right.normalize();

    const direction = new THREE.Vector3();
    if (w) direction.add(forward);
    if (s) direction.sub(forward);
    if (d) direction.add(right);
    if (a) direction.sub(right);

    if (direction.lengthSq() > 0) {
      direction.normalize().multiplyScalar(moveSpeed);
      camera.position.add(direction);
      controlsRef.current.target.add(direction);
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      minPolarAngle={0}
      maxPolarAngle={Math.PI / 2.2}
      maxDistance={250}
      minDistance={20}
      enablePan={true}
      enableDamping={true}
      dampingFactor={0.1}
      rotateSpeed={0.5}
    />
  );
};
