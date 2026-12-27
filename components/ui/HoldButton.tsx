import { useEffect, useRef, useState } from 'react';
import { TIMING } from '@/lib/motion';
import { buzz } from '@/utils/haptics';
import { Button } from './Button';
import { playSound } from '@/utils/sound';

interface HoldButtonProps {
  label: string;
  onComplete: () => void;
  disabled?: boolean;
}

/** Fires only after being held down, so it can't be tapped by accident. */
export function HoldButton({ label, onComplete, disabled }: HoldButtonProps) {
  const [holding, setHolding] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const stopSound = useRef<() => void>(undefined);

  const cancel = () => {
    stopSound.current?.();
    clearTimeout(timer.current);
    setHolding(false);
  };

  const start = () => {
    cancel();
    setHolding(true);
    stopSound.current = playSound('hold');
    timer.current = setTimeout(() => {
      setHolding(false);
      buzz(80);
      onComplete();
    }, TIMING.hold);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  const isPressKey = (key: string) => key === ' ' || key === 'Enter';

  return (
    <Button
      className='relative touch-none overflow-hidden select-none [-webkit-touch-callout:none]'
      onPointerDown={start}
      onPointerUp={cancel}
      onPointerLeave={cancel}
      onPointerCancel={cancel}
      disabled={disabled}
      onKeyDown={(event) => {
        if (isPressKey(event.key) && !event.repeat) start();
      }}
      onKeyUp={cancel}
      onContextMenu={(event) => event.preventDefault()}>
      {/* Fills the button while held. */}
      <span
        aria-hidden
        className='absolute inset-y-0 left-0 bg-wine'
        style={{
          width: holding ? '100%' : '0%',
          transition: `width ${holding ? TIMING.hold : 150}ms linear`,
        }}
      />
      <span className='relative'>{label}</span>
    </Button>
  );
}
