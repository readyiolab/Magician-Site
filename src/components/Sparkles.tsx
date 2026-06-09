/** Decorative SVG vectors used throughout the site. Pure SVG, no JS animation. */

export const SparkleBurst = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
    <path
      d="M40 6c2 14 8 20 22 22-14 2-20 8-22 22-2-14-8-20-22-22 14-2 20-8 22-22Z"
      fill="currentColor"
      opacity="0.85"
    />
    <circle cx="12" cy="14" r="2" fill="currentColor" opacity="0.6" />
    <circle cx="70" cy="64" r="2.5" fill="currentColor" opacity="0.6" />
  </svg>
);

export const WandSwirl = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 120 60" className={className} fill="none" aria-hidden="true">
    <path d="M4 50 C 30 10, 70 10, 116 50" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeDasharray="2 6" opacity="0.55" />
    <circle cx="116" cy="50" r="4" fill="currentColor" />
  </svg>
);

export const CardFan = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 120 90" className={className} fill="none" aria-hidden="true">
    {[-25, -10, 5, 20].map((r, i) => (
      <rect key={i} x="48" y="20" width="24" height="60" rx="3"
        transform={`rotate(${r} 60 80)`} fill="currentColor"
        opacity={0.15 + i * 0.15} stroke="currentColor" strokeOpacity="0.4" />
    ))}
  </svg>
);

export const StarTwinkle = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M12 2l1.8 6.6L20 10l-6.2 1.4L12 18l-1.8-6.6L4 10l6.2-1.4L12 2z" />
  </svg>
);

export const MoonCrescent = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
    <path d="M28 6a14 14 0 1 0 6 18A11 11 0 0 1 28 6z" fill="currentColor" opacity="0.85" />
  </svg>
);

export const DottedRing = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
    <circle cx="50" cy="50" r="44" stroke="currentColor" strokeWidth="1.5"
      strokeDasharray="2 5" opacity="0.5" />
    <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="1"
      strokeDasharray="1 4" opacity="0.35" />
  </svg>
);

export const TopHatIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
    <rect x="6" y="46" width="52" height="6" rx="3" fill="currentColor" />
    <rect x="16" y="10" width="32" height="40" rx="2" fill="currentColor" />
    <rect x="14" y="34" width="36" height="5" fill="var(--color-card)" opacity="0.6" />
  </svg>
);
