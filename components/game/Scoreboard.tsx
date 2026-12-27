import { HEAT_LEVELS, HEAT_NAMES } from '@/lib/game/constants';
import type { Player } from '@/lib/game/turn';
import type { HeatLevel, PlayerIndex } from '@/lib/game/types';
import { Panel } from '../ui/Panel';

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
          <Panel
            key={index}
            tone={index === turn ? 'active' : 'default'}
            className='rounded-xl px-3 py-2'>
            <p className='truncate font-semibold'>{player.name}</p>
            <p className='text-sm text-mute'>
              {player.hearts} of {goal} ♥
            </p>
          </Panel>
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
