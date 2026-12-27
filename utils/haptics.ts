/** Vibrates the phone where supported. Does nothing elsewhere. */
export function buzz(pattern: number | number[]): void {
  if (typeof navigator !== 'undefined') {
    navigator.vibrate?.(pattern);
  }
}
