import React, { useState, useMemo } from 'react';
import { Html } from '@react-three/drei';
import { EntityData, EntityType } from '../../types';
import { KINGDOMS } from '../../config/kingdoms';
import { getTerrainHeight } from '../../utils/terrain';
import { SelectRing } from '../shared/SelectRing';
import { VillageModel } from './VillageModel';
import { CastleModel } from './CastleModel';
import { TownModel } from './TownModel';

interface EntityNodeProps {
  data: EntityData;
  onClick: (data: EntityData) => void;
  isSelected: boolean;
}

export const EntityNode: React.FC<EntityNodeProps> = ({ data, onClick, isSelected }) => {
  const [hovered, setHovered] = useState(false);
  const color = KINGDOMS[data.kingdomId].color;
  const terrainY = useMemo(() => getTerrainHeight(data.position.x, data.position.z), [data.position]);

  const baseScale = 3.0;
  const scale = hovered ? baseScale * 1.15 : baseScale;

  return (
    <group
      position={[data.position.x, terrainY, data.position.z]}
      onClick={(e) => { e.stopPropagation(); onClick(data); }}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <SelectRing isSelected={isSelected} color={color} />

      <group scale={[scale, scale, scale]}>
        {data.type === EntityType.VILLAGE && <VillageModel color={color} isHovered={hovered} />}
        {data.type === EntityType.CASTLE && <CastleModel color={color} isHovered={hovered} />}
        {data.type === EntityType.TOWN && <TownModel color={color} isHovered={hovered} />}
      </group>

      {(hovered || isSelected || data.type === EntityType.TOWN) && (
        <Html position={[0, 9, 0]} center distanceFactor={25} style={{ pointerEvents: 'none' }}>
          <div className={`
            px-6 py-3 rounded-xl text-lg font-bold whitespace-nowrap shadow-[0_8px_12px_rgba(0,0,0,0.5)] border-4 transition-transform duration-200
            ${isSelected ? 'bg-yellow-100 border-yellow-500 text-black scale-110' : 'bg-slate-900/80 border-white/20 text-white'}
          `}>
            {data.name}
          </div>
        </Html>
      )}
    </group>
  );
};
