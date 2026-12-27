import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/utils/cn';

const buttonVariants = cva(
  'w-full rounded-xl font-semibold transition disabled:cursor-not-allowed disabled:opacity-40',
  {
    variants: {
      variant: {
        primary: 'bg-red text-bone enabled:hover:brightness-110',
        outline: 'border border-wine enabled:hover:border-red',
        link: 'font-normal text-mute underline enabled:hover:text-bone',
      },
      size: {
        md: 'px-4 py-3',
        sm: 'px-4 py-2 text-sm',
        inline: 'w-auto px-2 py-2 text-sm',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

type ButtonProps = ComponentProps<'button'> &
  VariantProps<typeof buttonVariants>;

export function Button({
  className,
  variant,
  size,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
