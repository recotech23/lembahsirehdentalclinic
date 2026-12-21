export function WhatsAppIcon({ size = 16, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
      <path d="M9.5 9.5c.2 1.8 2.2 3.8 4 4l1.1-1.1a.8.8 0 0 1 .9-.2l1.4.6a.8.8 0 0 1 .5.8c0 1-.8 1.9-1.9 1.9-3.9 0-7-3.1-7-7 0-1.1.9-1.9 1.9-1.9a.8.8 0 0 1 .8.5l.6 1.4a.8.8 0 0 1-.2.9L9.5 9.5Z" />
    </svg>
  );
}
