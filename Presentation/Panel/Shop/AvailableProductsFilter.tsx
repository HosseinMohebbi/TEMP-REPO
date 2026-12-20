import Link from "next/link";
import { buildShopHref } from "./shopQuery";

export type AvailableProductsFilterProps = {
  search?: string;
  categoryId?: number | null;
  pageCount?: number;
  availableOnly?: boolean;
  className?: string;
};

const AvailableProductsFilter = ({
  search = "",
  categoryId = null,
  pageCount = 8,
  availableOnly = false,
  className = "",
}: AvailableProductsFilterProps) => {
  const href = buildShopHref({
    search,
    categoryId,
    pageCount,
    availableOnly: !availableOnly,
  });

  return (
    <Link
      href={href}
      aria-pressed={availableOnly}
      className={`inline-flex h-11 shrink-0 cursor-pointer items-center justify-center rounded-xl px-4 text-sm font-medium transition-colors ${
        availableOnly
          ? "bg-brand text-white hover:bg-brand-dark"
          : "border border-border bg-white text-foreground hover:bg-surface"
      } ${className}`}
    >
      مشاهده کالاهای مجاز
    </Link>
  );
};

export default AvailableProductsFilter;
