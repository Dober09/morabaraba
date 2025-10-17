export interface Point {
  x: number;
  y: number;
}


export interface GridConfig{
  square: { x: number; y: number; w: number; h: number };
  horizontal: { startX: number; endX: number; startY: number; endY: number };
  vertical: { startX: number; endX: number; startY: number; endY: number };
  diagonal: { startX: number; endX: number; startY: number; endY: number };
  reversediagonal: { startX: number; endX: number; startY: number; endY: number };
}

export interface GameState{
  error: string | undefined;
  points: Point[];
  playerOnePoints: Point[];
  playerTwoPoints: Point[];
  isPlayerOneTurn: boolean;
  turnsPlayed: number;
  isPickedUp: boolean;
  oldValue?: Point;
  gamePhase: 'placement' | 'movement';
  winner?: 'playerOne' | 'playerTwo' | null | undefined;
}