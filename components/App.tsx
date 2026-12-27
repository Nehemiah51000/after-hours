'use client';

import { useState } from 'react';
import { GameScreen } from '@/components/game/GameScreen';
import { AgeGate } from '@/components/setup/AgeGate';
import { Lobby } from '@/components/setup/Lobby';
import { usePreventZoom } from '@/hooks/usePreventZoom';
import { useRestoreGame } from '@/hooks/useRestoreGame';
import { useGameStore } from '@/stores/gameStore';
import { WishScreen } from '@/components/setup/WishScreen';
import { usePwa } from '@/hooks/usePwa';
import { useAudio } from '@/hooks/useAudio';

/** Chooses the screen: age gate, then lobby, then game. */
export function App() {
  usePreventZoom();
  usePwa();

  const ready = useRestoreGame();
  const started = useGameStore((state) => state.started);
  const paused = useGameStore((state) => state.paused);
  const sealing = useGameStore((state) => state.wishStep !== null);
  // Deliberately not saved: the gate greets every fresh visit.
  const [confirmed, setConfirmed] = useState(false);

  useAudio(confirmed);

  if (!confirmed) return <AgeGate onEnter={() => setConfirmed(true)} />;
  if (!ready) return null;
  if (!started || paused) return <Lobby />;
  return sealing ? <WishScreen /> : <GameScreen />;
}
