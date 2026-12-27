import { infoFor } from '@/data/tiles';
import { cellFor } from '@/lib/game/layout';
import type { OwnedRoom, Tile } from '@/lib/game/types';
import { PLAYER_STYLES } from '@/data/playerStyles';

interface BoardTileProps {
  tile: Tile;
  index: number;
  /** True when the current player is standing here. */
  active: boolean;
  owned?: OwnedRoom;
}

export function BoardTile({ tile, index, active, owned }: BoardTileProps) {
  const { icon, label } = infoFor(tile);
  const { row, column } = cellFor(index);

  const tone = active
    ? 'border-red bg-wine text-bone'
    : tile.kind === 'room'
      ? 'border-wine bg-wine/25 text-bone'
      : 'border-line bg-velvet text-mute';

  return (
    <div
      style={{ gridRow: row, gridColumn: column }}
      className={`relative flex min-w-0 flex-col items-center justify-center rounded-md border pt-1 transition-colors ${tone}`}>
      <span aria-hidden className='text-base leading-none text-bone'>
        {icon}
      </span>
      <span className='mt-1 text-[clamp(0.5rem,2.2vw,0.625rem)] leading-none'>
        {label}
      </span>
      {/* One dot per room level, in the owner's colour. */}
      {owned && (
        <span
          role='img'
          aria-label={`Player ${owned.owner + 1}, level ${owned.level}`}
          className='absolute bottom-0.5 flex gap-0.5'>
          {Array.from({ length: owned.level }, (_, pip) => (
            <span
              key={pip}
              className={`size-1.5 rounded-full border border-bone ${PLAYER_STYLES[owned.owner]}`}
            />
          ))}
        </span>
      )}
    </div>
  );
}
