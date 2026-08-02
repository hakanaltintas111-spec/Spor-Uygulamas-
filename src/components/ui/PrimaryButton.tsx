import type { ButtonHTMLAttributes } from 'react';

interface PrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  accent?: string;
}

export function PrimaryButton({ accent = '#2FD1C5', className = '', style, children, ...rest }: PrimaryButtonProps) {
  return (
    <button
      className={`rounded-full px-5 py-2.5 text-sm font-semibold text-bg transition-all duration-150 hover:-translate-y-0.5 hover:opacity-90 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 ${className}`}
      style={{ backgroundColor: accent, boxShadow: `0 8px 20px -8px color-mix(in srgb, ${accent} 70%, transparent)`, ...style }}
      {...rest}
    >
      {children}
    </button>
  );
}
