import { Position } from './common';

export enum KingdomId {
  RED = 'RED_KINGDOM',
  BLUE = 'BLUE_KINGDOM',
  GREEN = 'GREEN_KINGDOM',
}

export interface KingdomData {
  id: KingdomId;
  name: string;
  color: string;
  cameraStart: Position;
}
