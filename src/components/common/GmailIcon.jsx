export function GmailIcon({ className = 'h-5 w-5' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Left Blue Pillar */}
      <path
        fill="#4285F4"
        d="M11 39h6V21.5l-9-6.75V36c0 1.66 1.34 3 3 3z"
      />
      {/* Right Green Pillar */}
      <path
        fill="#34A853"
        d="M31 39h6a3 3 0 0 0 3-3V14.75l-9 6.75V39z"
      />
      {/* Top-Right Yellow Wing */}
      <path
        fill="#FBBC04"
        d="M31 21.5v-9l2.8-2.1C36.7 8.2 40 10.3 40 13.9v.85l-9 6.75z"
      />
      {/* Center Red V */}
      <path
        fill="#EA4335"
        d="M17 12.5l7 5.25 7-5.25v9l-7 5.25-7-5.25v-9z"
      />
      {/* Top-Left Dark Red Wing */}
      <path
        fill="#C5221F"
        d="M8 14.75v-.85c0-3.6 3.3-5.7 6.2-3.5l2.8 2.1v9l-9-6.75z"
      />
    </svg>
  );
}
