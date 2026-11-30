import type { ReactNode } from "react";
import Link from "next/link";
import { HeartHandIcon } from "@/Presentation/Svgs/HeartHandIcon";

type LogoProps = {
  action?: ReactNode;
};

const Logo = ({ action }: LogoProps) => {
  return (
    <div className="mt-0 flex w-full items-center justify-between gap-2 border-b border-white/20 pb-5">
      <Link
        href="/"
        className="flex min-w-0 flex-1 cursor-pointer items-center justify-start gap-3 rounded-xl transition-opacity hover:opacity-90"
        aria-label="بازگشت به صفحه اصلی برسان"
      >
        <span
          className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white text-brand"
          aria-hidden
        >
          <HeartHandIcon className="size-9" />
        </span>
        <span className="flex flex-col">
          <span className="text-4xl font-bold leading-none text-white">
            برسان
          </span>
          <span className="mt-1.5 text-xs leading-none text-white/70">
            نیکی را به مقصد برسان
          </span>
        </span>
      </Link>
      {action}
    </div>
  );
};

export default Logo;
