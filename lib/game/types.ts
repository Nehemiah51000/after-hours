/** Core domain types. Nothing here depends on React or the browser. */

export type PlayerIndex = 0 | 1;

/** Temptation shop powers. */
export type Power = 'doubleIt' | 'yourTurn' | 'inCharge';

/** Powers that change a card already on the table. */
export type CardPower = Exclude<Power, 'inCharge'>;

/** 1 Flirty, 2 Heated, 3 Steamy, 4 No shame. */
export type HeatLevel = 1 | 2 | 3 | 4;

export type DieFace = 1 | 2 | 3 | 4 | 5 | 6;

export type CardCategory = 'tease' | 'touch' | 'dare' | 'truth';

export type RoomId = 'couch' | 'kitchen' | 'shower' | 'bedroom';

/** A square on the board. Room tiles also carry which room they are. */
export type Tile =
  | {
      kind:
        | CardCategory
        | 'start'
        | 'wild'
        | 'tied'
        | 'breather'
        | 'get-tied'
        | 'duel';
    }
  | { kind: 'room'; room: RoomId };

/** Kinds of play that can be switched off. */
export type CardTag = 'undress' | 'blindfold' | 'restraint' | 'oil' | 'food';

/** A claimed room. Level 1 claimed, 2 candles, 3 silk. */
export interface OwnedRoom {
  owner: PlayerIndex;
  level: number;
}

export type Rooms = Partial<Record<RoomId, OwnedRoom>>;

/** A chance to buy or upgrade the room you landed on. */
export interface RoomOffer {
  kind: 'claim' | 'upgrade';
  room: RoomId;
  cost: number;
  affordable: boolean;
}

/** The card currently face up. */
export interface ActiveCard {
  id: string;
  title: string;
  icon: string;
  text: string;
  level: HeatLevel;
  /** 0 means no timer. */
  seconds: number;
  /** Hearts earned by completing it. */
  hearts: number;
  /** How the card is completed. */
  finish: 'pass' | 'confirm' | 'rate' | 'duel';
  offer?: RoomOffer;
  /** The shop power applied to this card, if any. */
  power?: Power;
}
