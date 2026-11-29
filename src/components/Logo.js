import Image from 'next/image';

export default function Logo({ variant = 'light', size = 48, showWordmark = true, style }) {
  const isDark = variant === 'dark';

  const wordPrimary = isDark ? 'var(--brand-cream)' : 'var(--brand-navy)';
  const wordSecondary = isDark ? 'var(--text-muted)' : 'var(--brand-taupe)';

  return (
    <span
      style={{ display: 'inline-flex', alignItems: 'center', gap: `${size * 0.26}px`, ...style }}
      role="img"
      aria-label="NexStep Europe"
    >
      <Image
        src="/favicon.svg"
        alt=""
        width={size}
        height={size}
        unoptimized
        style={{
          display: 'block',
          flexShrink: 0,
          borderRadius: '50%',
          outline: isDark ? '1px solid var(--text-muted)' : undefined,
        }}
      />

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
