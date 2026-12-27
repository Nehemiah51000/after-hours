import { cva, type VariantProps } from 'class-variance-authority';

const brandVariants = cva(
  'font-display uppercase tracking-widest text-center',
  {
    variants: { size: { md: 'text-3xl', lg: 'text-5xl' } },
    defaultVariants: { size: 'md' },
  },
);

/** The game's wordmark. */
export function Brand({ size }: VariantProps<typeof brandVariants>) {
  return (
    <h1 className={brandVariants({ size })}>
      After <span className='text-red'>Hours</span>
    </h1>
  );
}
