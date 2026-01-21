import { KingdomId, KingdomData } from '../types';

export const MAP_SIZE = 300;

export const KINGDOMS: Record<KingdomId, KingdomData> = {
  [KingdomId.RED]: {
    id: KingdomId.RED,
    name: "Crimson Empire",
    color: "#ef4444",
    cameraStart: { x: -60, y: 50, z: -60 },
  },
  [KingdomId.BLUE]: {
    id: KingdomId.BLUE,
    name: "Azure Republic",
    color: "#3b82f6",
    cameraStart: { x: 60, y: 50, z: -60 },
  },
  [KingdomId.GREEN]: {
    id: KingdomId.GREEN,
    name: "Verdant Tribes",
    color: "#22c55e",
    cameraStart: { x: 0, y: 50, z: 80 },
  },
};
