import { Button } from '@/components/ui/Button';
import { MELT_BONUS } from '@/lib/game/constants';

const RATINGS = [
  { label: 'Warm', bonus: MELT_BONUS.warm },
  { label: 'Hot', bonus: MELT_BONUS.hot },
  { label: 'On fire', bonus: MELT_BONUS.onFire },
];

interface MeltRatingProps {
  partnerName: string;
  /** Hearts already earned, before the bonus. */
  hearts: number;
  onRate: (bonus: number) => void;
}

export function MeltRating({ partnerName, hearts, onRate }: MeltRatingProps) {
  return (
    <div className='space-y-2'>
      <p className='text-center font-display text-lg'>
        {partnerName}, did you melt?
      </p>
      <div className='grid grid-cols-3 gap-2'>
        {RATINGS.map(({ label, bonus }) => (
          <Button
            key={label}
            variant='outline'
            size='sm'
            onClick={() => onRate(bonus)}>
            {label}
            <span className='block text-mute'>{hearts + bonus} ♥</span>
          </Button>
        ))}
      </div>
    </div>
  );
}
