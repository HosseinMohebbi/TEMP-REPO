type HeartHandIconProps = {
  className?: string;
};

export function HeartHandIcon({ className }: HeartHandIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M12 8.7 10.4 7a3 3 0 0 0-4.2 4.3L12 17l5.8-5.7A3 3 0 0 0 13.6 7L12 8.7ZM2 20l6-3 4 2 5-1 5-4" />
    </svg>
  );
}
