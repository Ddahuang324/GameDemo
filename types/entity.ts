import { Position } from './common';
import { KingdomId } from './kingdom';

export enum EntityType {
  TOWN = 'TOWN',
  CASTLE = 'CASTLE',
  VILLAGE = 'VILLAGE',
}

export interface EntityData {
  id: string;
  name: string;
  type: EntityType;
  kingdomId: KingdomId;
  position: Position;
  population: number;
  prosperity: number;
  parentId?: string;
}
