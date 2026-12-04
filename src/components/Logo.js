export default function Logo({ variant = 'light', size = 48 }) {
  return (
    <span
      className={variant === 'dark' ? 'brand-logo brand-logo-dark' : 'brand-logo'}
      style={{ '--logo-base-size': `${size}px` }}
      role="img"
      aria-label="NexStep Europe"
    >
      <span className="brand-emblem" aria-hidden="true" />
      <svg className="brand-wordmark" viewBox="0 0 290 116" aria-hidden="true" focusable="false">
        <g className="brand-name">
          <path d="M0 0h10l25 36V0h10v53H35L10 17v36H0Z" />
          <path d="M52 0h45v10H52zm0 21h35v10H52zm0 22h35v10H52z" />
          <path d="M86 53 123 0h13L99 53Zm2-53h13l11 16-6 9Zm29 32 15 21h-13l-8-12Z" />
          <path d="M132 15c0-10 8-15 20-15 8 0 14 2 20 7l-6 8c-4-4-9-6-15-6s-9 2-9 6c0 4 5 5 12 7 12 3 19 7 19 16 0 10-8 16-21 16-9 0-17-3-23-9l6-8c5 5 11 7 17 7 7 0 11-2 11-6 0-4-4-6-12-8-11-2-19-6-19-15Z" />
          <path d="M173 0h36v10h-13v43h-10V10h-13Z" />
          <path d="M214 0h33v10h-23v11h21v10h-21v12h23v10h-33Z" />
          <path fillRule="evenodd" d="M252 0h19c12 0 19 7 19 18s-8 18-20 18h-8v17h-10Zm10 10v16h8c6 0 10-3 10-8s-4-8-10-8Z" />
        </g>
        <g className="brand-region">
          <path d="M0 58h36v11H0zm0 23h36v11H0zm0 23h36v11H0z" />
          <path d="M43 58h11v33c0 9 4 14 12 14s12-5 12-14V58h11v33c0 16-8 25-23 25s-23-9-23-25Z" />
          <path fillRule="evenodd" d="M96 58h22c12 0 20 7 20 18 0 8-5 14-11 17l15 22h-13l-14-20h-8v20H96Zm11 10v17h10c6 0 10-3 10-9s-4-8-10-8Z" />
          <path fillRule="evenodd" d="M168 57c16 0 27 12 27 30s-11 29-27 29-27-11-27-29 11-30 27-30Zm0 11c-10 0-16 8-16 19s6 18 16 18 16-7 16-18-6-19-16-19Z" />
          <path fillRule="evenodd" d="M201 58h21c13 0 21 7 21 19s-8 19-21 19h-10v19h-11Zm11 10v18h9c7 0 11-3 11-9s-4-9-11-9Z" />
          <path d="M248 58h40v11h-40zm0 23h40v11h-40zm0 23h40v11h-40z" />
        </g>
      </svg>
    </span>
  );
}
