interface SafetyControlsProps {
  onCool: () => void;
  onStop: () => void;
}

/** Always within reach: either player can use these, no reason needed. */
export function SafetyControls({ onCool, onStop }: SafetyControlsProps) {
  const style = 'rounded-xl border border-wine py-3 text-sm';

  return (
    <div className='grid grid-cols-2 gap-2'>
      <button type='button' onClick={onCool} className={style}>
        Cool it down
      </button>
      <button type='button' onClick={onStop} className={style}>
        Stop game
      </button>
    </div>
  );
}
