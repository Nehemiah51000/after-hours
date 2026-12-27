interface ToggleProps {
  label: string;
  checked: boolean;
  onChange: () => void;
}

/** A labelled on/off switch. */
export function Toggle({ label, checked, onChange }: ToggleProps) {
  return (
    <label className='flex cursor-pointer items-center justify-between py-2'>
      <span>{label}</span>
      <input
        type='checkbox'
        role='switch'
        className='peer sr-only'
        checked={checked}
        onChange={onChange}
      />
      <span
        aria-hidden
        className='h-6 w-11 rounded-full bg-line p-0.5 transition-colors peer-checked:bg-red peer-focus-visible:outline-2 peer-focus-visible:outline-red peer-checked:*:translate-x-5'>
        <span className='block size-5 rounded-full bg-bone transition-transform' />
      </span>
    </label>
  );
}
