import { ROOM_INFO, TILE_INFO } from '@/data/tiles';
import { cellFor } from '@/lib/game/layout';
import type { Tile } from '@/lib/game/types';

interface BoardTileProps {
  tile: Tile;
  index: number;
  /** True when the current player is standing here. */
  active: boolean;
}

export function BoardTile({ tile, index, active }: BoardTileProps) {
  const { icon, label } =
    tile.kind === 'room' ? ROOM_INFO[tile.room] : TILE_INFO[tile.kind];
  const { row, column } = cellFor(index);

  const tone = active
    ? 'border-red bg-wine text-bone'
    : tile.kind === 'room'
      ? 'border-wine bg-wine/25 text-bone'
      : 'border-line bg-velvet text-mute';

  return (
    <div
      style={{ gridRow: row, gridColumn: column }}
      className={`flex min-w-0 flex-col items-center justify-center rounded-md border pt-1 transition-colors ${tone}`}>
      <span aria-hidden className='text-base leading-none text-bone'>
        {icon}
      </span>
      <span className='mt-1 text-[clamp(0.5rem,2.2vw,0.625rem)] leading-none'>
        {label}
      </span>
    </div>
  );
}
