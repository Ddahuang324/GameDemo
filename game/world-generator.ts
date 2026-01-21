import { EntityData, EntityType, KingdomId, Position } from '../types';
import { KINGDOMS } from '../config/kingdoms';

const getRadialPos = (centerX: number, centerZ: number, angleRad: number, radius: number): Position => {
  return {
    x: centerX + Math.cos(angleRad) * radius,
    y: 0,
    z: centerZ + Math.sin(angleRad) * radius,
  };
};

export const generateWorld = (): EntityData[] => {
  const entities: EntityData[] = [];

  const centers: Record<KingdomId, { x: number; z: number }> = {
    [KingdomId.RED]: { x: -70, z: -50 },
    [KingdomId.BLUE]: { x: 70, z: -50 },
    [KingdomId.GREEN]: { x: 0, z: 80 },
  };

  Object.values(KINGDOMS).forEach((kingdom) => {
    const cx = centers[kingdom.id].x;
    const cz = centers[kingdom.id].z;

    const townAngle = Math.random() * Math.PI * 2;
    const townOffset = Math.random() * 5;
    const townPos = getRadialPos(cx, cz, townAngle, townOffset);

    const townId = `${kingdom.id}_TOWN`;
    const town: EntityData = {
      id: townId,
      name: `${kingdom.name} City`,
      type: EntityType.TOWN,
      kingdomId: kingdom.id,
      position: townPos,
      population: Math.floor(Math.random() * 5000) + 2000,
      prosperity: Math.floor(Math.random() * 100),
    };
    entities.push(town);

    const townRingRadius = 22;
    const townRingStartAngle = Math.random() * Math.PI * 2;

    for (let i = 0; i < 3; i++) {
      const baseAngle = townRingStartAngle + (i * (Math.PI * 2) / 3);
      const angle = baseAngle + (Math.random() - 0.5) * 0.5;
      const dist = townRingRadius + (Math.random() - 0.5) * 4;
      const vPos = getRadialPos(townPos.x, townPos.z, angle, dist);

      entities.push({
        id: `${townId}_VILLAGE_${i+1}`,
        name: `${town.name} Hamlet ${i+1}`,
        type: EntityType.VILLAGE,
        kingdomId: kingdom.id,
        position: vPos,
        population: Math.floor(Math.random() * 500) + 100,
        prosperity: Math.floor(Math.random() * 50),
        parentId: townId,
      });
    }

    const castleAngle = Math.random() * Math.PI * 2;
    const castleDist = 45 + Math.random() * 10;
    const castlePos = getRadialPos(townPos.x, townPos.z, castleAngle, castleDist);

    const castleId = `${kingdom.id}_CASTLE`;
    const castle: EntityData = {
      id: castleId,
      name: `${kingdom.name} Fortress`,
      type: EntityType.CASTLE,
      kingdomId: kingdom.id,
      position: castlePos,
      population: Math.floor(Math.random() * 1000) + 500,
      prosperity: Math.floor(Math.random() * 80),
    };
    entities.push(castle);

    const castleRingRadius = 14;
    const castleRingStartAngle = Math.random() * Math.PI * 2;

    for (let i = 0; i < 2; i++) {
      const baseAngle = castleRingStartAngle + (i * Math.PI);
      const angle = baseAngle + (Math.random() - 0.5) * 0.4;
      const dist = castleRingRadius + (Math.random() - 0.5) * 3;
      const vPos = getRadialPos(castlePos.x, castlePos.z, angle, dist);

      entities.push({
        id: `${castleId}_VILLAGE_${i+1}`,
        name: `${castle.name} Outpost ${i+1}`,
        type: EntityType.VILLAGE,
        kingdomId: kingdom.id,
        position: vPos,
        population: Math.floor(Math.random() * 300) + 50,
        prosperity: Math.floor(Math.random() * 40),
        parentId: castleId,
      });
    }
  });

  return entities;
};

export const INITIAL_WORLD_DATA = generateWorld();
