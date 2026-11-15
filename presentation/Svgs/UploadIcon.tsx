type UploadIconProps = {
  className?: string;
};

export function UploadIcon({ className }: UploadIconProps) {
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
      <path d="M12 17V3m-5 5 5-5 5 5M4 16v4h16v-4" />
    </svg>
  );
}
