import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/utils/cn';

/** The card-like surface used across the app. */
const panelVariants = cva('rounded-2xl border', {
  variants: {
    tone: {
      default: 'border-line bg-velvet',
      active: 'border-red bg-velvet shadow-lg shadow-red/30',
      inset: 'border-line bg-ink',
    },
  },
  defaultVariants: { tone: 'default' },
});

type PanelProps = ComponentProps<'div'> & VariantProps<typeof panelVariants>;

export function Panel({ className, tone, ...props }: PanelProps) {
  return <div className={cn(panelVariants({ tone }), className)} {...props} />;
}
