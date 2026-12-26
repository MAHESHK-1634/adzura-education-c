export function WhatsAppIcon({ className = 'h-5 w-5' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Official WhatsApp Green Emblem */}
      <path
        fill="#25D366"
        d="M24 3C12.4 3 3 12.4 3 24c0 3.7.96 7.18 2.65 10.2L3 45l11.05-2.6A20.9 20.9 0 0 0 24 45c11.6 0 21-9.4 21-21S35.6 3 24 3z"
      />
      {/* Crisp White Speech-Bubble Outline */}
      <path
        stroke="#FFFFFF"
        strokeWidth="3.1"
        strokeLinejoin="round"
        d="M15.11 36.7A15.5 15.5 0 1 0 9.95 30.55L8.5 39.2l6.61-2.5z"
      />
      {/* Solid White Phone Handset */}
      <path
        fill="#FFFFFF"
        d="M31.6 27.6c-.4-.2-2.4-1.2-2.8-1.3-.4-.1-.6-.2-.9.2-.3.4-1 1.3-1.3 1.6-.2.3-.5.3-.9.1-.4-.2-1.8-.7-3.4-2.1-1.2-1.1-2.1-2.5-2.3-2.9-.2-.4 0-.6.2-.8.2-.2.4-.5.6-.7.2-.2.3-.4.4-.7.1-.3.1-.5 0-.7-.1-.2-.9-2.2-1.3-3-.3-.8-.7-.7-.9-.7h-.8c-.3 0-.7.1-1.1.5-.4.4-1.5 1.4-1.5 3.5s1.5 4.1 1.7 4.4c.2.3 3 4.6 7.3 6.4 1 .4 1.8.7 2.4.9 1 .3 2 .3 2.7.2.8-.1 2.4-1 2.8-1.9.3-1 .3-1.8.2-1.9-.1-.2-.4-.3-.8-.5z"
      />
    </svg>
  );
}
