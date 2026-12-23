import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes } from 'react';

type Shared = { label: string; error?: string; hint?: string };

export function TextField({ label, error, hint, className, ...rest }: Shared & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  const msg = error ? `${id}-e` : hint ? `${id}-h` : undefined;
  return (
    <div className={`field ${className ?? ''}`}>
      <label className="field__label" htmlFor={id}>{label}</label>
      <input id={id} className="field__control" aria-invalid={error ? true : undefined} aria-describedby={msg} {...rest} />
      {error ? <span id={`${id}-e`} className="field__error" role="alert">{error}</span> : hint ? <span id={`${id}-h`} className="field__hint">{hint}</span> : null}
    </div>
  );
}

export function SelectField({ label, error, hint, className, children, ...rest }: Shared & SelectHTMLAttributes<HTMLSelectElement> & { children: ReactNode }) {
  const id = useId();
  return (
    <div className={`field ${className ?? ''}`}>
      <label className="field__label" htmlFor={id}>{label}</label>
      <select id={id} className="field__control" aria-invalid={error ? true : undefined} {...rest}>{children}</select>
      {error ? <span className="field__error" role="alert">{error}</span> : hint ? <span className="field__hint">{hint}</span> : null}
    </div>
  );
}