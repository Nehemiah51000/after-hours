import { cx } from 'class-variance-authority';
import { twMerge } from 'tailwind-merge';

/** Joins class names. When two Tailwind classes clash, the later one wins. */
export function cn(...inputs: Parameters<typeof cx>): string {
  return twMerge(cx(...inputs));
}
