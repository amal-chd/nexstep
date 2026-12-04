import Image from 'next/image';

export default function Logo({ variant = 'light', size = 48 }) {
  return (
    <span
      className={variant === 'dark' ? 'brand-logo brand-logo-dark' : 'brand-logo'}
      style={{ '--logo-base-size': `${size}px` }}
      role="img"
      aria-label="NexStep Europe"
    >
      <Image
        src="/favicon.svg"
        alt=""
        width={size}
        height={size}
        unoptimized
      />
      <span className="brand-wordmark" aria-hidden="true">
        <span className="brand-name">NEXSTEP</span>
        <span className="brand-region">EUROPE</span>
      </span>
    </span>
  );
}
