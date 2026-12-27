import { Button } from '@/components/ui/Button';
import { Panel } from '@/components/ui/Panel';
import { useGameStore } from '@/stores/gameStore';
import { useSettingsStore } from '@/stores/settingsStore';

/** The unfinished game, ready to pick back up. */
export function DraftPanel() {
  const { players, goal, resume } = useGameStore();
  const settings = useSettingsStore();

  return (
    <Panel tone='active' className='space-y-3 p-4 text-center'>
      <h2 className='font-display text-xl'>Where were we?</h2>
      <p className='text-sm text-mute'>
        {players[0].name} {players[0].hearts} ♥, {players[1].name}{' '}
        {players[1].hearts} ♥, first to {goal}
      </p>
      <Button onClick={() => resume(settings)}>Resume game</Button>
    </Panel>
  );
}
