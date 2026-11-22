import Link from "next/link";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type PageNavigationProps = {
  page: number;
  totalPages: number;
  search?: string;
  categoryId?: number | null;
  pageCount?: number;
  className?: string;
};

function getVisiblePages(page: number, totalPages: number): number[] {
  return Array.from({ length: totalPages }, (_, index) => index + 1).filter(
    (pageNumber) => {
      if (totalPages <= 7) {
        return true;
      }
      if (pageNumber === 1 || pageNumber === totalPages) {
        return true;
      }
      return Math.abs(pageNumber - page) <= 1;
    },
  );
}

function buildHref(input: {
  search?: string;
  categoryId?: number | null;
  pageCount?: number;
  page: number;
}): string {
  const params = new URLSearchParams();
  const search = input.search?.trim() ?? "";

  if (search) {
    params.set("search", search);
  }
  if (input.categoryId != null) {
    params.set("categoryId", String(input.categoryId));
  }
  if (input.pageCount != null && input.pageCount !== 8) {
    params.set("pageCount", String(input.pageCount));
  }
  if (input.page > 1) {
    params.set("page", String(input.page));
  }

  const qs = params.toString();
  return qs ? `/panel/shop?${qs}` : "/panel/shop";
}

const navClassName =
  "inline-flex h-10 items-center justify-center rounded-xl border border-border bg-white px-4 text-sm text-foreground transition-colors hover:bg-surface";

const PageNavigation = ({
  page,
  totalPages,
  search = "",
  categoryId = null,
  pageCount = 8,
  className = "",
}: PageNavigationProps) => {
  const safeTotalPages = Math.max(1, totalPages);
  const currentPage = Math.min(Math.max(page, 1), safeTotalPages);
  const pages = getVisiblePages(currentPage, safeTotalPages);
  const canPrev = currentPage > 1;
  const canNext = currentPage < safeTotalPages;

  const hrefFor = (nextPage: number) =>
    buildHref({
      search,
      categoryId,
      pageCount,
      page: nextPage,
    });

  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-2 ${className}`}
    >
      {canPrev ? (
        <Link href={hrefFor(currentPage - 1)} className={navClassName}>
          قبلی
        </Link>
      ) : (
        <span className={`${navClassName} cursor-not-allowed opacity-50`}>
          قبلی
        </span>
      )}

      {pages.map((pageNumber, index) => {
        const previous = pages[index - 1];
        const showEllipsis = previous != null && pageNumber - previous > 1;
        const isActive = pageNumber === currentPage;

        return (
          <span key={pageNumber} className="inline-flex items-center gap-2">
            {showEllipsis ? (
              <span className="px-1 text-sm text-muted">…</span>
            ) : null}
            {isActive ? (
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-brand text-sm font-bold text-white">
                {toPersianDigits(pageNumber)}
              </span>
            ) : (
              <Link
                href={hrefFor(pageNumber)}
                className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-white text-sm text-foreground transition-colors hover:bg-surface"
              >
                {toPersianDigits(pageNumber)}
              </Link>
            )}
          </span>
        );
      })}

      {canNext ? (
        <Link href={hrefFor(currentPage + 1)} className={navClassName}>
          بعدی
        </Link>
      ) : (
        <span className={`${navClassName} cursor-not-allowed opacity-50`}>
          بعدی
        </span>
      )}
    </div>
  );
};

export default PageNavigation;
