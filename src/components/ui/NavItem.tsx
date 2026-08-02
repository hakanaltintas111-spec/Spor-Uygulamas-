import type { ReactNode } from 'react';

interface NavItemProps {
  icon: ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}

export function NavItem({ icon, label, active, onClick }: NavItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={`group relative flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors duration-150 ${
        active ? 'bg-surface-alt text-text' : 'text-text-muted hover:bg-surface-alt/60 hover:text-text'
      }`}
    >
      <span
        className={`absolute top-1/2 left-0 h-4 w-0.5 -translate-y-1/2 rounded-full bg-pulse transition-opacity duration-150 ${
          active ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <span className={active ? 'text-pulse' : 'text-text-muted transition-colors group-hover:text-text'}>{icon}</span>
      <span className="hidden md:inline">{label}</span>
    </button>
  );
}
