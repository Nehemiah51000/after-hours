import type { CardTag } from '@/lib/game/types';

/** The yes/no list shown in the lobby. */
export const TAG_OPTIONS: readonly { tag: CardTag; label: string }[] = [
  { tag: 'undress', label: 'Undressing' },
  { tag: 'blindfold', label: 'Blindfolds' },
  { tag: 'restraint', label: 'Being held or tied' },
  { tag: 'oil', label: 'Oil and lotion' },
  { tag: 'food', label: 'Food and drink' },
];
