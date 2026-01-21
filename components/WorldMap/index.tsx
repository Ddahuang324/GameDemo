import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Stars, BakeShadows, SoftShadows, Environment } from '@react-three/drei';
import { EntityData } from '../../types';
import { KINGDOMS } from '../../config/kingdoms';
import { Terrain } from './Terrain';
import { KingdomBoundary } from './KingdomBoundary';
import { EntityNode } from '../entities/EntityNode';
import { MapController } from './MapController';

interface WorldMapProps {
  entities: EntityData[];
  onSelectEntity: (entity: EntityData | null) => void;
  selectedEntityId: string | null;
}

export const WorldMap: React.FC<WorldMapProps> = ({ entities, onSelectEntity, selectedEntityId }) => {
  return (
    <Canvas shadows camera={{ position: [0, 100, 100], fov: 30 }} dpr={[1, 2]}>
      <fog attach="fog" args={['#2563eb', 80, 450]} />
      <color attach="background" args={['#2563eb']} />

      <Environment preset="sunset" blur={0.6} background={false} />
      <ambientLight intensity={0.4} />

      <directionalLight
        position={[80, 120, 80]}
        intensity={1.5}
        castShadow
        shadow-bias={-0.0004}
        shadow-mapSize={[2048, 2048]}
      >
        <orthographicCamera attach="shadow-camera" args={[-200, 200, 200, -200]} />
      </directionalLight>

      <Stars radius={300} depth={50} count={3000} factor={4} saturation={0} fade speed={0.5} />

      <Terrain />

      {Object.values(KINGDOMS).map(kingdom => {
        const kingdomEntities = entities.filter(e => e.kingdomId === kingdom.id);
        return (
          <KingdomBoundary
            key={kingdom.id}
            entities={kingdomEntities}
            color={kingdom.color}
          />
        );
      })}

      {entities.map((entity) => (
        <EntityNode
          key={entity.id}
          data={entity}
          onClick={onSelectEntity}
          isSelected={selectedEntityId === entity.id}
        />
      ))}

      <MapController />

      <BakeShadows />
      <SoftShadows size={10} samples={10} focus={0.5} />
    </Canvas>
  );
};
