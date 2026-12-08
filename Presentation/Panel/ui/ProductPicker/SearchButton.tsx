"use client";

type SearchButtonProps = {
  onClick: () => void;
  disabled?: boolean;
  isLoading?: boolean;
};

export default function SearchButton({
  onClick,
  disabled = false,
  isLoading = false,
}: SearchButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || isLoading}
      className="inline-flex h-[42px] shrink-0 cursor-pointer items-center justify-center rounded-lg bg-brand px-4 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70"
    >
      {isLoading ? "در حال جستجو..." : "جستجو"}
    </button>
  );
}
