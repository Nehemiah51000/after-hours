import { Brand } from '@/components/ui/Brand';
import { Button } from '@/components/ui/Button';
import { Panel } from '@/components/ui/Panel';

export function AgeGate({ onEnter }: { onEnter: () => void }) {
  return (
    <main className='flex flex-1 flex-col justify-center gap-6'>
      <Brand size='lg' />
      <Panel className='space-y-3 p-5 text-center'>
        <p>This game is for consenting adults, 18 and over.</p>
        <p className='text-sm text-mute'>
          Agree on a safe word. Either of you can skip, cool down or stop at any
          time, no reason needed.
        </p>
        <Button onClick={onEnter}>We&apos;re both 18+ and we&apos;re in</Button>
      </Panel>
    </main>
  );
}
