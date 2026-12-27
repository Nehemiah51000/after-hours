/** What each temptation shop power says on screen. */
import type { Power } from '@/lib/game/types';

export const POWER_INFO: Record<Power, { label: string; description: string }> =
  {
    doubleIt: {
      label: 'Double it',
      description: "Make your partner's timed card last twice as long.",
    },
    yourTurn: {
      label: 'Your turn instead',
      description: 'Hand your challenge to your partner to perform.',
    },
    inCharge: {
      label: "I'm in charge",
      description:
        'Before you roll, your partner follows your lead for two minutes.',
    },
  };
