"use client";

/**
 * NexStep Europe brand mark.
 * Emblem: navy roundel with a cream top-view aircraft whose form reads as an "N".
 *
 * variant="light"  -> for light backgrounds (navy disc, navy wordmark)   [default]
 * variant="dark"   -> for dark backgrounds  (cream ring, cream wordmark)
 */
export default function Logo({ variant = 'light', size = 48, showWordmark = true, style }) {
  const isDark = variant === 'dark';

  const disc = 'var(--brand-navy)';
  const ink = 'var(--brand-cream)'; // aircraft + N are always cream
  const wordPrimary = isDark ? 'var(--brand-cream)' : 'var(--brand-navy)';
  const wordSecondary = 'var(--brand-taupe)';

  return (
    <span
      style={{ display: 'inline-flex', alignItems: 'center', gap: `${size * 0.26}px`, ...style }}
      aria-label="NexStep Europe"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0, display: 'block' }}
        role="img"
      >
        {isDark ? (
          <circle cx="50" cy="50" r="46" fill="none" stroke={ink} strokeWidth="3.5" />
        ) : (
          <circle cx="50" cy="50" r="48" fill={disc} />
        )}
        <g fill={ink}>
          {/* aircraft — top view, nose up */}
          <path d="M50 13 L53 23 L79 34 L79 37 L53.6 30.5 L53 38 L61.5 43 L61.5 45 L51 40.5 L50 42 L49 40.5 L38.5 45 L38.5 43 L47 38 L46.4 30.5 L21 37 L21 34 L47 23 Z" />
          {/* N monogram */}
          <rect x="29" y="40" width="9.5" height="40" rx="4.5" />
          <rect x="61.5" y="40" width="9.5" height="40" rx="4.5" />
          <path d="M35 43 L69 78 L63.5 82 L29.5 47 Z" />
        </g>
      </svg>

      {showWordmark && (
        <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
          <span
            style={{
              fontWeight: 800,
              letterSpacing: `${size * 0.02}px`,
              fontSize: `${size * 0.5}px`,
              color: wordPrimary,
            }}
          >
            NEXSTEP
          </span>
          <span
            style={{
              fontWeight: 600,
              letterSpacing: `${size * 0.19}px`,
              fontSize: `${size * 0.23}px`,
              color: wordSecondary,
              marginTop: `${size * 0.08}px`,
              marginRight: `-${size * 0.19}px`,
            }}
          >
            EUROPE
          </span>
        </span>
      )}
    </span>
  );
}
