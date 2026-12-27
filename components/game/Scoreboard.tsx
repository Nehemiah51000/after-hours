import { HEAT_LEVELS, HEAT_NAMES } from '@/lib/game/constants';
import type { Player } from '@/lib/game/turn';
import type { HeatLevel, PlayerIndex } from '@/lib/game/types';

interface ScoreboardProps {
  players: [Player, Player];
  turn: PlayerIndex;
  goal: number;
  heat: HeatLevel;
}

export function Scoreboard({ players, turn, goal, heat }: ScoreboardProps) {
  return (
    <header className='space-y-3'>
      <div className='grid grid-cols-2 gap-2'>
        {players.map((player, index) => (
          <div
            key={index}
            className={`rounded-xl border bg-velvet px-3 py-2 ${
              index === turn
                ? 'border-red shadow-lg shadow-red/30'
                : 'border-line'
            }`}>
            <p className='truncate font-semibold'>{player.name}</p>
            <p className='text-sm text-mute'>
              {player.hearts} of {goal} ♥
            </p>
          </div>
        ))}
      </div>

      <div>
        <div className='flex gap-1'>
          {HEAT_LEVELS.map((level) => (
            <span
              key={level}
              className={`h-1.5 flex-1 rounded-full ${
                level <= heat ? 'bg-red' : 'bg-line'
              }`}
            />
          ))}
        </div>
        <p className='mt-1 text-xs text-mute'>Heat: {HEAT_NAMES[heat]}</p>
      </div>
    </header>
  );
}
