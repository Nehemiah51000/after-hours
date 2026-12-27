import { Brand } from '@/components/ui/Brand';
import { Button } from '@/components/ui/Button';
import { ChoiceGroup } from '@/components/ui/ChoiceGroup';
import { Panel } from '@/components/ui/Panel';
import { TextField } from '@/components/ui/TextField';
import { Toggle } from '@/components/ui/Toggle';
import { TAG_OPTIONS } from '@/data/tags';
import { HEART_GOALS, HEAT_LEVELS, HEAT_NAMES } from '@/lib/game/constants';
import { useGameStore } from '@/stores/gameStore';
import { useSettingsStore } from '@/stores/settingsStore';
import { HoldButton } from '@/components/ui/HoldButton';
import { hasDraft } from '@/lib/game/turn';
import { DraftPanel } from './DraftPanel';
import { InstallPanel } from './InstallPanel';
import { SoundToggle } from '@/components/ui/SoundToggle';

const HEAT_OPTIONS = HEAT_LEVELS.map((level) => ({
  value: level,
  label: HEAT_NAMES[level],
}));

const GOAL_NAMES = {
  12: 'Quickie',
  20: 'Date night',
  30: 'All night',
} as const;

const GOAL_OPTIONS = HEART_GOALS.map((goal) => ({
  value: goal as number,
  label: GOAL_NAMES[goal],
}));

export function Lobby() {
  const settings = useSettingsStore();
  const start = useGameStore((state) => state.start);
  const draft = useGameStore(hasDraft);
  const { names, cap, goal, excluded, update, toggleTag } = settings;
  const begin = () => start({ names, cap, goal, excluded });

  return (
    <>
      <InstallPanel />
      <main className='space-y-4'>
        <Brand />
        {draft && <DraftPanel />}
        <form
          className='space-y-4'
          onSubmit={(event) => {
            event.preventDefault();
            // With a draft saved, only the hold button may replace it.
            if (!draft) begin();
          }}>
          <Panel className='space-y-4 p-4'>
            <TextField
              label='Your name'
              maxLength={16}
              value={names[0]}
              onChange={(event) =>
                update({ names: [event.target.value, names[1]] })
              }
            />
            <TextField
              label="Partner's name"
              maxLength={16}
              value={names[1]}
              onChange={(event) =>
                update({ names: [names[0], event.target.value] })
              }
            />
            <ChoiceGroup
              legend='Hottest level allowed'
              options={HEAT_OPTIONS}
              value={cap}
              onChange={(value) => update({ cap: value })}
            />
            <ChoiceGroup
              legend='Game length'
              options={GOAL_OPTIONS}
              value={goal}
              onChange={(value) => update({ goal: value })}
            />
          </Panel>

          <Panel className='p-4'>
            <h2 className='font-display text-xl'>What&apos;s on the menu?</h2>
            <p className='mb-2 text-sm text-mute'>
              Decide together. If either of you says no, switch it off.
            </p>
            {TAG_OPTIONS.map(({ tag, label }) => (
              <Toggle
                key={tag}
                label={label}
                checked={!excluded.includes(tag)}
                onChange={() => toggleTag(tag)}
              />
            ))}
          </Panel>

          {draft ? (
            <HoldButton label='Hold to start a new game' onComplete={begin} />
          ) : (
            <Button type='submit'>Start the game</Button>
          )}
        </form>
        <div className='flex justify-center'>
          <SoundToggle />
        </div>
      </main>
    </>
  );
}
