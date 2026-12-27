import { HEAT_LEVELS, HEAT_NAMES } from '@/lib/game/constants';
import type { HeatLevel } from '@/lib/game/types';
import { cn } from '@/utils/cn';

interface HeatDialProps {
  heat: HeatLevel;
  /** Levels above this are locked. */
  cap: HeatLevel;
  disabled: boolean;
  onChange: (level: HeatLevel) => void;
}

/** Four tappable bars that set the heat. */
export function HeatDial({ heat, cap, disabled, onChange }: HeatDialProps) {
  return (
    <div>
      <div className='flex gap-1'>
        {HEAT_LEVELS.map((level) => (
          <button
            key={level}
            type='button'
            disabled={disabled || level > cap}
            onClick={() => onChange(level)}
            aria-label={`Set heat to ${HEAT_NAMES[level]}`}
            aria-pressed={level === heat}
            // Tall tap target around a slim bar.
            className='flex-1 py-3 disabled:cursor-not-allowed'>
            <span
              className={cn(
                'block h-2 rounded-full bg-line transition-colors',
                level <= heat && 'bg-red shadow-md shadow-red/60',
                level > cap && 'opacity-30',
              )}
            />
          </button>
        ))}
      </div>
      <p className='flex justify-between text-xs text-mute'>
        <span>Heat: {HEAT_NAMES[heat]}</span>
        <span>{heat < cap ? 'Tap to turn up the heat' : 'At your limit'}</span>
      </p>
    </div>
  );
}
