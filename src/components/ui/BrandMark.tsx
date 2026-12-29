export function BrandMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="1" y="1" width="34" height="34" stroke="currentColor" strokeWidth="1" />
      <circle cx="15" cy="18" r="7.5" stroke="currentColor" strokeWidth="1.15" />
      <path
        d="M21 25.5V10.5L26 17.5L31 10.5V25.5"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="square"
        strokeLinejoin="miter"
        transform="translate(-3 0)"
      />
    </svg>
  );
}
