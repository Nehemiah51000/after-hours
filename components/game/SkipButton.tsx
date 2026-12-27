import { Button } from '@/components/ui/Button';

export function SkipButton({ onSkip }: { onSkip: () => void }) {
  return (
    <Button variant='link' size='sm' onClick={onSkip}>
      Skip, no questions asked
    </Button>
  );
}
