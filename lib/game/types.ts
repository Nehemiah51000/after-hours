/** Core domain types. Nothing here depends on React or the browser. */

export type PlayerIndex = 0 | 1;

/** 1 Flirty, 2 Heated, 3 Steamy, 4 No shame. */
export type HeatLevel = 1 | 2 | 3 | 4;

export type DieFace = 1 | 2 | 3 | 4 | 5 | 6;

export type CardCategory = 'tease' | 'touch' | 'dare' | 'truth';

export type RoomId = 'couch' | 'kitchen' | 'shower' | 'bedroom';

/** A square on the board. Room tiles also carry which room they are. */
export type Tile =
  | {
      kind: CardCategory | 'start' | 'wild' | 'tied' | 'breather' | 'get-tied';
    }
  | { kind: 'room'; room: RoomId };
