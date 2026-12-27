import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { HoldButton } from '@/components/ui/HoldButton';
import { Panel } from '@/components/ui/Panel';
import { TextField } from '@/components/ui/TextField';

interface WishFormProps {
  name: string;
  onSeal: (wish: string) => void;
}

/** One player's private turn at the vault. */
export function WishForm({ name, onSeal }: WishFormProps) {
  const [open, setOpen] = useState(false);
  const [wish, setWish] = useState('');

  if (!open) {
    return (
      <Panel className='space-y-3 p-5 text-center'>
        <p className='font-display text-2xl'>Pass the phone to {name}</p>
        <p className='text-sm text-mute'>No peeking.</p>
        <HoldButton
          label={`I'm ${name}, hold to open`}
          onComplete={() => setOpen(true)}
        />
      </Panel>
    );
  }

  return (
    <Panel tone='active' className='space-y-3 p-5'>
      <TextField
        label='If you win, what do you want?'
        placeholder='Tonight I want...'
        maxLength={140}
        autoComplete='off'
        value={wish}
        onChange={(event) => setWish(event.target.value)}
      />
      <Button onClick={() => onSeal(wish)} disabled={!wish.trim()}>
        Seal my wish
      </Button>
      <Button variant='link' size='sm' onClick={() => onSeal('')}>
        No wish this time
      </Button>
    </Panel>
  );
}
