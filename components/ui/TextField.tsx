import type { ComponentProps } from 'react';

type TextFieldProps = ComponentProps<'input'> & { label: string };

export function TextField({ label, ...props }: TextFieldProps) {
  return (
    <label className='block'>
      <span className='mb-1 block text-sm text-mute'>{label}</span>
      {/* text-base stops iOS zooming in on focus. */}
      <input
        className='w-full rounded-xl border border-line bg-ink px-3 py-3 text-base'
        {...props}
      />
    </label>
  );
}
