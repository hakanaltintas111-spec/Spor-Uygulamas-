interface EntryRowProps {
  accent: string;
  title: string;
  meta: string;
  value: string;
  onRemove?: () => void;
}

export function EntryRow({ accent, title, meta, value, onRemove }: EntryRowProps) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border bg-surface-alt px-4 py-3 transition-all duration-150 hover:-translate-y-0.5 hover:border-text-muted/40 hover:shadow-md hover:shadow-black/25">
      <span
        className="h-2.5 w-2.5 shrink-0 rounded-full transition-shadow duration-150"
        style={{ backgroundColor: accent, boxShadow: `0 0 0 3px color-mix(in srgb, ${accent} 18%, transparent)` }}
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-text">{title}</p>
        <p className="text-xs text-text-muted">{meta}</p>
      </div>
      <span className="font-mono text-sm text-text">{value}</span>
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`${title} kaydını sil`}
          className="ml-1 rounded-full p-1 text-text-muted transition-colors hover:text-pulse"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      )}
    </div>
  );
}
