import { useRef, type ClipboardEvent, type KeyboardEvent } from 'react';
import { onlyDigits } from '../../lib/phone';

type Props = { value: string; onChange: (value: string) => void; length?: number; label?: string };

/** Six separate boxes: type, backspace, arrow keys and paste all work. */
export function OtpInput({ value, onChange, length = 6, label = 'Six-digit code' }: Props) {
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  const focus = (i: number) => refs.current[Math.max(0, Math.min(length - 1, i))]?.focus();
  const set = (i: number, digit: string) => {
    const chars = value.padEnd(length, ' ').split('');
    chars[i] = digit || ' ';
    onChange(chars.join('').replace(/ +$/, ''));
  };

  const onKey = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !value[i]?.trim() && i > 0) { e.preventDefault(); set(i - 1, ''); focus(i - 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); focus(i - 1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); focus(i + 1); }
  };
  const onPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const digits = onlyDigits(e.clipboardData.getData('text'), length);
    if (!digits) return;
    e.preventDefault();
    onChange(digits);
    focus(digits.length >= length ? length - 1 : digits.length);
  };

  return (
    <div className="otp" role="group" aria-label={label}>
      {Array.from({ length }, (_, i) => (
        <input
          key={i}
          ref={(el) => { refs.current[i] = el; }}
          className="otp__digit"
          inputMode="numeric"
          autoComplete={i === 0 ? 'one-time-code' : 'off'}
          maxLength={1}
          aria-label={`Digit ${i + 1} of ${length}`}
          value={value[i]?.trim() ?? ''}
          onChange={(e) => {
            const d = onlyDigits(e.target.value, 1);
            set(i, d);
            if (d) focus(i + 1);
          }}
          onKeyDown={(e) => onKey(i, e)}
          onPaste={onPaste}
        />
      ))}
    </div>
  );
}