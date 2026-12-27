import { useCountdown } from '@/hooks/useCountdown';

export function CardTimer({ seconds }: { seconds: number }) {
  const { remaining, running, start } = useCountdown(seconds);

  return (
    <button
      type='button'
      onClick={start}
      disabled={running}
      className='w-full rounded-xl border border-wine py-3 font-semibold tabular-nums'>
      {!running
        ? `Start ${seconds}s timer`
        : remaining > 0
          ? `${remaining}s`
          : 'Time!'}
    </button>
  );
}
