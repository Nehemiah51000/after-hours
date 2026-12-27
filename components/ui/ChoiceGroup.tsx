import { useId } from 'react';

interface ChoiceGroupProps<T extends string | number> {
  legend: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}

/** Pick one option from a row of segments. */
export function ChoiceGroup<T extends string | number>({
  legend,
  options,
  value,
  onChange,
}: ChoiceGroupProps<T>) {
  const name = useId();

  return (
    <fieldset>
      <legend className='mb-1 text-sm text-mute'>{legend}</legend>
      <div className='grid auto-cols-fr grid-flow-col gap-1'>
        {options.map((option) => (
          <label
            key={option.value}
            className='flex cursor-pointer items-center justify-center rounded-xl border border-line bg-ink px-1 py-3 text-center text-sm has-checked:border-red has-checked:bg-wine has-focus-visible:outline-2 has-focus-visible:outline-red'>
            <input
              type='radio'
              name={name}
              className='sr-only'
              checked={option.value === value}
              onChange={() => onChange(option.value)}
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
