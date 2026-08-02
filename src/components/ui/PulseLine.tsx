export function PulseLine() {
  return (
    <svg viewBox="0 0 300 60" className="h-10 w-full max-w-md" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M0,30 L70,30 L85,8 L100,52 L115,14 L130,46 L145,30 L300,30"
        fill="none"
        stroke="var(--color-pulse)"
        strokeOpacity={0.2}
        strokeWidth={2}
      />
      <path
        d="M0,30 L70,30 L85,8 L100,52 L115,14 L130,46 L145,30 L300,30"
        fill="none"
        stroke="var(--color-pulse)"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1000}
        className="animate-pulse-travel"
      />
    </svg>
  );
}
