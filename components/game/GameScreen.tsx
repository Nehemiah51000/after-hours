'use client';

import { MotionConfig } from 'motion/react';
import { Board } from '@/components/board/Board';
import { Button } from '@/components/ui/Button';
import { usePreventZoom } from '@/hooks/usePreventZoom';
import { useRestoreGame } from '@/hooks/useRestoreGame';
import { useTurnSequence } from '@/hooks/useTurnSequence';
import { heatFor } from '@/lib/game/heat';
import { isOver } from '@/lib/game/turn';
import { useGameStore } from '@/stores/gameStore';
import { CardSheet } from './CardSheet';
import { Die } from './Die';
import { SafetyControls } from './SafetyControls';
import { Scoreboard } from './Scoreboard';

export function GameScreen() {
  usePreventZoom();
  useRestoreGame();
  useTurnSequence();

  const game = useGameStore();
  const { players, turn, phase, die, winner } = game;
  const current = players[turn];
  const partner = players[turn === 0 ? 1 : 0];
  const over = isOver(game);

  const status =
    winner !== null
      ? `${players[winner].name} wins! ${players[winner === 0 ? 1 : 0].name} owes one wish, within limits.`
      : game.ended
        ? 'Game stopped. Cuddle time.'
        : phase === 'idle'
          ? `${current.name}, tap the die`
          : phase === 'rolling'
            ? 'Rolling...'
            : `You rolled ${die}`;

  return (
    <MotionConfig reducedMotion='user'>
      <main className='flex flex-1 flex-col justify-between gap-4'>
        <Scoreboard
          players={players}
          turn={turn}
          goal={game.goal}
          heat={heatFor(game.rolls, game.cap)}
        />

        <Board
          positions={[players[0].position, players[1].position]}
          activeTile={current.position}>
          <Die
            value={die}
            rolling={phase === 'rolling'}
            disabled={over || phase !== 'idle'}
            onRoll={game.roll}
          />
          <p aria-live='polite' className='mt-4 px-2 text-center text-sm'>
            {status}
          </p>
        </Board>

        {over ? (
          <Button onClick={game.newGame}>New game</Button>
        ) : (
          <SafetyControls onCool={game.cool} onStop={game.stop} />
        )}

        <CardSheet
          card={phase === 'landed' ? game.card : null}
          playerName={current.name}
          partnerName={partner.name}
          onResolve={game.resolve}
          onCool={game.cool}
          onStop={game.stop}
        />
      </main>
    </MotionConfig>
  );
}
