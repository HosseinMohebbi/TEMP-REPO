import Link from "next/link";
import type { ReactNode } from "react";

const DEFAULT_CLASS_NAME =
  "inline-flex h-10 items-center justify-center rounded-xl border border-border bg-white px-4 text-sm font-bold text-brand transition-colors hover:bg-surface";

type LinkButtonProps = {
  href: string;
  children: ReactNode;
  className?: string;
  target?: string;
  rel?: string;
};

const LinkButton = ({
  href,
  children,
  className,
  target,
  rel,
}: LinkButtonProps) => {
  const resolvedClassName = className?.trim()
    ? `${DEFAULT_CLASS_NAME} ${className.trim()}`
    : DEFAULT_CLASS_NAME;

  return (
    <Link href={href} target={target} rel={rel} className={resolvedClassName}>
      {children}
    </Link>
  );
};

export default LinkButton;
