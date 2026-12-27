import { Panel } from '@/components/ui/Panel';
import type { Player } from '@/lib/game/turn';
import type { PlayerIndex } from '@/lib/game/types';

interface ScoreboardProps {
  players: [Player, Player];
  turn: PlayerIndex;
  goal: number;
}

export function Scoreboard({ players, turn, goal }: ScoreboardProps) {
  return (
    <header className='grid grid-cols-2 gap-2'>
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
    </header>
  );
}
