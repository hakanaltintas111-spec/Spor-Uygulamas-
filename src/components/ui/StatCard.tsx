import type { ReactNode } from 'react';
import { Card } from './Card';

interface StatCardProps {
  label: string;
  value: number;
  unit?: string;
  accent: string;
  icon?: ReactNode;
}

export function StatCard({ label, value, unit = 'kcal', accent, icon }: StatCardProps) {
  return (
    <Card className="card-surface-hover relative flex flex-col gap-3 overflow-hidden transition-transform duration-200 hover:-translate-y-0.5">
      <span
        className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full opacity-25 blur-2xl"
        style={{ backgroundColor: accent }}
      />
      <span
        className="absolute inset-x-0 top-0 h-0.5"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
      />
      <div className="relative flex items-center justify-between">
        <span className="text-xs font-medium tracking-wide text-text-muted uppercase">{label}</span>
        {icon && (
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg"
            style={{ color: accent, backgroundColor: `color-mix(in srgb, ${accent} 14%, transparent)` }}
          >
            {icon}
          </span>
        )}
      </div>
      <div className="flex items-baseline gap-1.5 font-mono">
        <span className="text-2xl font-semibold text-text">{Math.round(value).toLocaleString('tr-TR')}</span>
        <span className="text-xs text-text-muted">{unit}</span>
      </div>
    </Card>
  );
}
