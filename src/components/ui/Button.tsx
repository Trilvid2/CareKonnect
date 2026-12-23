import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';

type Common = { variant?: 'primary' | 'secondary' | 'text'; size?: 'md' | 'sm'; block?: boolean; children: ReactNode };

const cls = ({ variant = 'primary', size = 'md', block }: Common) =>
  ['btn', `btn--${variant}`, size === 'sm' && 'btn--sm', block && 'btn--block'].filter(Boolean).join(' ');

export function Button({ variant, size, block, children, className, ...rest }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" className={[cls({ variant, size, block, children }), className].filter(Boolean).join(' ')} {...rest}>
      {children}
    </button>
  );
}

export function ButtonLink({ variant, size, block, children, ...rest }: Common & LinkProps) {
  return (
    <Link className={cls({ variant, size, block, children })} {...rest}>
      {children}
    </Link>
  );
}

/** A same-page anchor styled as a button (for example, scroll to the waitlist). */
export function ButtonAnchor({ variant, size, block, children, href, ...rest }: Common & { href: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={cls({ variant, size, block, children })} href={href} {...rest}>
      {children}
    </a>
  );
}