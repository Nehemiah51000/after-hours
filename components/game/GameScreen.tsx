import { useState } from 'react';
import { MotionConfig } from 'motion/react';

import { Board } from '@/components/board/Board';
import { Button } from '@/components/ui/Button';
import { useTurnSequence } from '@/hooks/useTurnSequence';
import { otherPlayer } from '@/lib/game/players';
import { isOver } from '@/lib/game/turn';
import { useGameStore } from '@/stores/gameStore';
import { CardSheet } from './CardSheet';
import { Die } from './Die';
import { GameBar } from './GameBar';
import { HeatDial } from './HeatDial';
import { Scoreboard } from './Scoreboard';
import { ShopSheet } from './ShopSheet';
import { FinaleSheet } from './FinaleSheet';

export function GameScreen() {
  const [shopOpen, setShopOpen] = useState(false);
  useTurnSequence();

  const game = useGameStore();
  const { players, turn, phase, die, winner, heat } = game;
  const current = players[turn];
  const over = isOver(game);

  const status =
    winner !== null
      ? `${players[winner].name} wins! ${players[otherPlayer(winner)].name} owes one wish, within limits.`
      : game.ended
        ? 'Game stopped. Cuddle time.'
        : phase === 'idle'
          ? `${current.name}, tap the die`
          : phase === 'rolling'
            ? 'Rolling...'
            : `You rolled ${die}`;

  return (
    <MotionConfig reducedMotion='user'>
      <main data-heat={heat} className='flex flex-1 flex-col gap-3'>
        <GameBar
          over={over}
          onMenu={game.pause}
          onStop={game.stop}
          onShop={() => setShopOpen(true)}
        />
        <Scoreboard players={players} turn={turn} goal={game.goal} />
        <HeatDial
          heat={heat}
          cap={game.cap}
          disabled={over}
          onChange={game.setHeat}
        />

        <div className='flex flex-1 flex-col justify-center'>
          <Board
            positions={[players[0].position, players[1].position]}
            activeTile={current.position}
            rooms={game.rooms}>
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
        </div>

        {over && <Button onClick={game.newGame}>New game</Button>}

        <CardSheet
          card={phase === 'landed' ? game.card : null}
          players={players}
          turn={turn}
          onResolve={game.resolve}
          onPower={game.buyPower}
          onCool={game.cool}
          onStop={game.stop}
        />
        <ShopSheet
          open={shopOpen}
          player={current}
          ready={phase === 'idle'}
          onTakeCharge={game.takeCharge}
          onClose={() => setShopOpen(false)}
        />
        {winner !== null && (
          <FinaleSheet
            winnerName={players[winner].name}
            partnerName={players[otherPlayer(winner)].name}
            wish={game.wishes[winner]}
            onNewGame={game.newGame}
          />
        )}
      </main>
    </MotionConfig>
  );
}
