type IconProps = { size?: number };

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export function DashboardIcon({ size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} aria-hidden="true">
      <path d="M3 12h4M3 12a9 9 0 1 1 18 0M3 12a9 9 0 0 0 3.5 7.1" />
      <path d="M12 12l4.5-5.5" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function UserIcon({ size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} aria-hidden="true">
      <circle cx="12" cy="8" r="3.5" />
      <path d="M4.5 20c1.4-4 4-6 7.5-6s6.1 2 7.5 6" />
    </svg>
  );
}

export function NutritionIcon({ size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} aria-hidden="true">
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4l2.5 2.5" />
    </svg>
  );
}

export function SupplementIcon({ size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} aria-hidden="true">
      <rect x="7" y="3" width="10" height="18" rx="5" />
      <path d="M7 12h10" />
    </svg>
  );
}

export function ActivityIcon({ size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} aria-hidden="true">
      <path d="M6.5 8v8M17.5 8v8M6.5 12h11" />
      <path d="M3.5 9.5v5M20.5 9.5v5" />
    </svg>
  );
}

export function FlameIcon({ size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} aria-hidden="true">
      <path d="M12 3c1 2.5-2 3.8-2 6.5a3 3 0 0 0 6 0c1.2 1 2 2.6 2 4.3a6 6 0 0 1-12 0C6 10 8.5 8 12 3Z" />
    </svg>
  );
}

export function BalanceIcon({ size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} aria-hidden="true">
      <path d="M12 3v18M8 7H4l2.5 5A2.8 2.8 0 0 1 4 14.5M16 7h4l-2.5 5a2.8 2.8 0 0 0 2.5 2.5" />
      <path d="M4 7l4-1.5M20 7l-4-1.5" />
    </svg>
  );
}
