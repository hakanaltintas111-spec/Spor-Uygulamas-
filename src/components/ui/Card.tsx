import type { FormHTMLAttributes, HTMLAttributes } from 'react';

type CardProps =
  | ({ as?: 'div' } & HTMLAttributes<HTMLDivElement>)
  | ({ as: 'form' } & FormHTMLAttributes<HTMLFormElement>);

export function Card({ as = 'div', className = '', children, ...rest }: CardProps) {
  const classes = `card-surface rounded-2xl border border-border bg-surface p-5 ${className}`;

  if (as === 'form') {
    return (
      <form className={classes} {...(rest as FormHTMLAttributes<HTMLFormElement>)}>
        {children}
      </form>
    );
  }

  return (
    <div className={classes} {...(rest as HTMLAttributes<HTMLDivElement>)}>
      {children}
    </div>
  );
}
