import { Button } from '@/components/ui/Button';

interface SafetyControlsProps {
  onCool: () => void;
  onStop: () => void;
}

/** Always within reach: either player can use these, no reason needed. */
export function SafetyControls({ onCool, onStop }: SafetyControlsProps) {
  return (
    <div className='grid grid-cols-2 gap-2'>
      <Button variant='outline' size='sm' onClick={onCool}>
        Cool it down
      </Button>
      <Button variant='outline' size='sm' onClick={onStop}>
        Stop game
      </Button>
    </div>
  );
}
