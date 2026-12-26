import { useId } from 'react';

export function InstagramIcon({ className = 'h-5 w-5' }) {
  const gradId = useId();

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient
          id={gradId}
          cx="0.3"
          cy="1.07"
          r="1.35"
        >
          <stop offset="0%" stopColor="#FDF497" />
          <stop offset="10%" stopColor="#FDF497" />
          <stop offset="45%" stopColor="#FD5949" />
          <stop offset="68%" stopColor="#D6249F" />
          <stop offset="100%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      {/* Official Instagram Gradient Rounded Square */}
      <rect x="4" y="4" width="40" height="40" rx="11" fill={`url(#${gradId})`} />
      {/* Camera Outline */}
      <rect
        x="11.5"
        y="11.5"
        width="25"
        height="25"
        rx="7.5"
        stroke="#FFFFFF"
        strokeWidth="3"
      />
      {/* Lens Circle */}
      <circle
        cx="24"
        cy="24"
        r="6.2"
        stroke="#FFFFFF"
        strokeWidth="3"
      />
      {/* Top-Right Viewfinder Dot */}
      <circle cx="32.2" cy="15.8" r="1.9" fill="#FFFFFF" />
    </svg>
  );
}

export function FacebookIcon({ className = 'h-5 w-5' }) {
  const clipId = useId();

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="24" cy="24" r="21" />
        </clipPath>
      </defs>
      <circle cx="24" cy="24" r="21" fill="#1877F2" />
      <g clipPath={`url(#${clipId})`}>
        <path
          fill="#FFFFFF"
          d="M26.8 46V26.8h5.6l.9-5.6h-6.5v-3.6c0-1.6.8-2.8 3.1-2.8h3.7V9.8c-.6-.1-2.8-.3-5.3-.3-5.2 0-8.7 3.2-8.7 9.1v2.6h-5.8v5.6h5.8V46h7.2z"
        />
      </g>
    </svg>
  );
}
