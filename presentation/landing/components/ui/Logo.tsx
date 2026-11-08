import Link from "next/link";

type LogoProps = {
  variant?: "light" | "dark";
  showTagline?: boolean;
};

export function Logo({ variant = "light", showTagline = true }: LogoProps) {
  const isLight = variant === "light";

  return (
    <Link href="/" className="inline-flex items-center gap-2.5">
      <span
        className={`flex size-10 items-center justify-center rounded-xl ${
          isLight ? "bg-white/15 text-white" : "bg-brand text-white"
        }`}
        aria-hidden
      >
        <svg viewBox="0 0 24 24" className="size-5 fill-current" role="img">
          <path d="M12 21s-6.5-4.35-9.2-8.1C1.1 10.7 1.4 7.6 3.6 5.9c2-1.5 4.7-1.1 6.2.7L12 9l2.2-2.4c1.5-1.8 4.2-2.2 6.2-.7 2.2 1.7 2.5 4.8.8 7C18.5 16.65 12 21 12 21z" />
        </svg>
      </span>
      <span className="flex flex-col">
        <span
          className={`text-lg font-bold leading-none tracking-tight ${
            isLight ? "text-white" : "text-brand"
          }`}
        >
          برسان
        </span>
        {showTagline ? (
          <span
            className={`mt-1 text-[10px] leading-none ${
              isLight ? "text-white/75" : "text-muted"
            }`}
          >
            نیکی را به مقصد برسان
          </span>
        ) : null}
      </span>
    </Link>
  );
}
