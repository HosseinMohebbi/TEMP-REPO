import type { ReactNode } from "react";
import Link from "next/link";

type ShowResultMessageProps = {
  title?: string;
  message: string;
  icon?: ReactNode;
  backHref: string;
  backLabel?: string;
  linkHref?: string;
  linkLabel?: string;
  className?: string;
};

const DefaultSuccessIcon = () => (
  <span
    className="flex size-14 items-center justify-center rounded-full bg-brand text-white shadow-sm"
    aria-hidden
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-7"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  </span>
);

const ShowResultMessage = ({
  title = "عملیات موفق",
  message,
  icon,
  backHref,
  backLabel = "بازگشت",
  linkHref,
  linkLabel,
  className = "",
}: ShowResultMessageProps) => {
  return (
    <div
      className={`flex w-full flex-col items-center gap-4 rounded-2xl border border-brand/15 bg-brand-soft px-5 py-8 text-center shadow-sm ${className}`}
      role="status"
      aria-live="polite"
    >
      {icon ?? <DefaultSuccessIcon />}

      <div className="space-y-1.5">
        <h3 className="text-base font-bold text-brand sm:text-lg">{title}</h3>
        <p className="max-w-md text-sm leading-6 text-foreground/80">
          {message}
        </p>
      </div>

      <div className="mt-1 flex flex-wrap items-center justify-center gap-2.5">
        {linkHref && linkLabel ? (
          <Link
            href={linkHref}
            className="inline-flex h-10 items-center justify-center rounded-xl border border-brand bg-white px-4 text-sm font-bold text-brand transition-colors hover:bg-surface"
          >
            {linkLabel}
          </Link>
        ) : null}

        <Link
          href={backHref}
          className="inline-flex h-10 items-center justify-center rounded-xl border border-brand bg-brand px-4 text-sm font-bold text-white transition-colors hover:border-brand-dark hover:bg-brand-dark"
        >
          {backLabel}
        </Link>
      </div>
    </div>
  );
};

export default ShowResultMessage;
