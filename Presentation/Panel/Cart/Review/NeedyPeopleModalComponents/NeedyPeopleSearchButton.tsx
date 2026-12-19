"use client";

type NeedyPeopleSearchButtonProps = {
  isLoading?: boolean;
  disabled?: boolean;
};

export const NeedyPeopleSearchButton = ({
  isLoading = false,
  disabled = false,
}: NeedyPeopleSearchButtonProps) => {
  return (
    <button
      type="submit"
      disabled={disabled || isLoading}
      aria-label="جستجو"
      className="inline-flex size-[42px] shrink-0 cursor-pointer items-center justify-center rounded-lg bg-brand text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70"
    >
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
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
    </button>
  );
};
