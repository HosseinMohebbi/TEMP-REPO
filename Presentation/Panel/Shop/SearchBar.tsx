type SearchBarProps = {
  search?: string;
  categoryId?: number | null;
  pageCount?: number;
  availableOnly?: boolean;
  placeholder?: string;
  buttonLabel?: string;
  className?: string;
};

const SearchBar = ({
  search = "",
  categoryId = null,
  pageCount = 8,
  availableOnly = false,
  placeholder = "جستجوی کالا...",
  buttonLabel = "جستجو",
  className = "",
}: SearchBarProps) => {
  return (
    <form
      method="get"
      action="/panel/shop"
      className={`flex w-full items-center gap-2 ${className}`}
    >
      {categoryId != null ? (
        <input type="hidden" name="categoryId" value={categoryId} />
      ) : null}
      {pageCount !== 8 ? (
        <input type="hidden" name="pageCount" value={pageCount} />
      ) : null}
      {availableOnly ? (
        <input type="hidden" name="available" value="1" />
      ) : null}

      <label className="relative min-w-0 flex-1">
        <span className="sr-only">{placeholder}</span>
        <span className="pointer-events-none absolute inset-y-0 start-3 z-10 flex items-center text-muted">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-5"
            aria-hidden
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m16 16 5 5" />
          </svg>
        </span>
        <input
          key={search}
          type="search"
          name="search"
          defaultValue={search}
          placeholder={placeholder}
          className="h-11 w-full rounded-full border border-border bg-white pe-4 ps-11 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand"
        />
      </label>

      <button
        type="submit"
        className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-brand px-6 text-sm font-bold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
      >
        {buttonLabel}
      </button>
    </form>
  );
};

export default SearchBar;
