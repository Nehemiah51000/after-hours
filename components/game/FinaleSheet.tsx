import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { HoldButton } from '@/components/ui/HoldButton';
import { Panel } from '@/components/ui/Panel';
import { Sheet } from '@/components/ui/Sheet';
import { HeartRain } from './HeartRain';

interface FinaleSheetProps {
  winnerName: string;
  partnerName: string;
  wish: string;
  onNewGame: () => void;
}

/** Breaks the winner's seal and lets their partner answer. */
export function FinaleSheet({
  winnerName,
  partnerName,
  wish,
  onNewGame,
}: FinaleSheetProps) {
  const [open, setOpen] = useState(true);
  const [revealed, setRevealed] = useState(false);
  const [answer, setAnswer] = useState<'yes' | 'no' | null>(null);

  const renderBody = () => {
    if (!revealed) {
      return (
        <HoldButton
          label='Hold to break the seal'
          onComplete={() => setRevealed(true)}
        />
      );
    }

    return (
      <>
        <Panel tone='inset' className='p-5 text-center font-display text-xl'>
          {wish || `No wish was sealed. ${winnerName}, say it out loud.`}
        </Panel>

        {answer === null ? (
          <div className='grid grid-cols-2 gap-2'>
            <Button onClick={() => setAnswer('yes')}>Yes please</Button>
            <Button variant='outline' onClick={() => setAnswer('no')}>
              Not tonight
            </Button>
          </div>
        ) : (
          <>
            <p className='text-center'>
              {answer === 'yes'
                ? 'Then put the phone down. 🔥'
                : "That's completely fine. Pick something you both want."}
            </p>
            <Button onClick={onNewGame}>New game</Button>
          </>
        )}
      </>
    );
  };

  return (
    <>
      {open && <HeartRain />}
      <Sheet open={open} labelledBy='finale-title'>
        <h2 id='finale-title' className='text-center font-display text-3xl'>
          {winnerName} wins
        </h2>
        <p className='text-center text-sm text-mute'>
          {partnerName}, you have the final say.
        </p>
        {renderBody()}
        <Button variant='link' size='sm' onClick={() => setOpen(false)}>
          Close
        </Button>
      </Sheet>
    </>
  );
}
