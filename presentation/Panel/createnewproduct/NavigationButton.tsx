type NavigationButtonProps = {
  text: string;
  onClick: () => void;
  disabled?: boolean;
  className?: string;
  direction?: "next" | "prev";
};

const NavigationButton = ({
  text,
  onClick,
  disabled = false,
  className,
  direction = "next",
}: NavigationButtonProps) => {
  const isPrev = direction === "prev";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-brand px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60 ${className ?? ""}`}
    >
      {isPrev ? (
        <>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4"
            aria-hidden
          >
            <path d="m10 7 5 5-5 5" />
          </svg>
          <span>{text}</span>
        </>
      ) : (
        <>
          <span>{text}</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4"
            aria-hidden
          >
            <path d="m14 7-5 5 5 5" />
          </svg>
        </>
      )}
    </button>
  );
};

export default NavigationButton;
