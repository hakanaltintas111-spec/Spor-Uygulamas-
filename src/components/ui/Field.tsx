import type { ReactNode } from 'react';

interface FieldProps {
  label: string;
  htmlFor?: string;
  children: ReactNode;
}

export function Field({ label, htmlFor, children }: FieldProps) {
  return (
    <label htmlFor={htmlFor} className="flex flex-col gap-1.5">
      <span className="text-xs font-medium tracking-wide text-text-muted uppercase">{label}</span>
      {children}
    </label>
  );
}

export function fieldInputClass(extra = '') {
  return `rounded-xl border border-border bg-surface-alt px-3.5 py-2.5 text-sm text-text placeholder:text-text-muted outline-none transition-colors focus-visible:border-teal ${extra}`;
}
