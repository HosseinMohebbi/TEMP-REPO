"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import type { GetCatalogProductsItemServiceOutputDTO } from "@/Application/Products/DTOs/Output/GetCatalogProductsServiceOutputDTO";
import { GetCatalogProductsService } from "@/Application/Products/Services/GetCatalogProductsService";
import {
  ProductMainCategoriesService,
  type ProductMainCategoryItemDTO,
} from "@/Application/Products/Services/ProductMainCategoriesService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import { CatalogProductCard } from "@/Presentation/Panel/Catalog/CatalogProductCard";

const PAGE_SIZE_OPTIONS = [5, 10, 15, 20] as const;

export function CatalogProductsPage() {
  const [products, setProducts] = useState<
    GetCatalogProductsItemServiceOutputDTO[]
  >([]);
  const [mainCategories, setMainCategories] = useState<
    ProductMainCategoryItemDTO[]
  >([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [mainCategoryId, setMainCategoryId] = useState("");

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<(typeof PAGE_SIZE_OPTIONS)[number]>(
    5,
  );
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(searchQuery.trim());
      setPage(1);
    }, 350);

    return () => window.clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    let cancelled = false;

    void new ProductMainCategoriesService(new HttpClient())
      .GetAll()
      .then((categories) => {
        if (!cancelled) {
          setMainCategories(categories);
        }
      })
      .catch((loadError) => {
        if (!cancelled) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "بارگذاری دسته‌بندی‌ها ناموفق بود.",
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    const loadProducts = async () => {
      await Promise.resolve();
      if (cancelled) {
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const result = await new GetCatalogProductsService(
          new HttpClient(),
        ).GetAll({
          SearchQuery: debouncedSearch || undefined,
          MainCategoryId: mainCategoryId
            ? Number(mainCategoryId)
            : undefined,
          Page: page,
          PageSize: pageSize,
        });

        if (cancelled) {
          return;
        }

        setProducts(result.Items);
        setTotalPages(Math.max(result.TotalPages, 1));
        setTotalCount(result.TotalCount);
      } catch (loadError) {
        if (cancelled) {
          return;
        }

        setProducts([]);
        setError(
          loadError instanceof Error
            ? loadError.message
            : "بارگذاری فروشگاه کالاها ناموفق بود.",
        );
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    void loadProducts();

    return () => {
      cancelled = true;
    };
  }, [debouncedSearch, mainCategoryId, page, pageSize]);

  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1)
    .filter((pageNumber) => {
      if (totalPages <= 7) {
        return true;
      }
      if (pageNumber === 1 || pageNumber === totalPages) {
        return true;
      }
      return Math.abs(pageNumber - page) <= 1;
    });

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search
          className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted sm:right-4 sm:size-5"
          aria-hidden
          strokeWidth={1.8}
        />
        <input
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="جستجو..."
          className="w-full rounded-2xl border border-border bg-white py-3 pr-10 pl-4 text-sm text-foreground shadow-sm outline-none transition-colors placeholder:text-muted focus:border-brand sm:py-3.5 sm:pr-12 sm:text-base"
        />
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <button
            type="button"
            onClick={() => {
              setMainCategoryId("");
              setPage(1);
            }}
            className={`shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
              !mainCategoryId
                ? "bg-brand text-white"
                : "bg-white text-foreground ring-1 ring-border hover:bg-surface"
            }`}
          >
            همه
          </button>
          {mainCategories.map((category) => {
            const isActive = mainCategoryId === String(category.Id);
            return (
              <button
                key={category.Id}
                type="button"
                onClick={() => {
                  setMainCategoryId(String(category.Id));
                  setPage(1);
                }}
                className={`shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-brand text-white"
                    : "bg-white text-foreground ring-1 ring-border hover:bg-surface"
                }`}
              >
                {toPersianDigits(category.Name)}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between lg:justify-end lg:gap-4">
          <p className="text-sm text-muted">
            {toPersianDigits(totalCount)} عنوان قابل مشاهده برای این گروه
          </p>
          <label className="inline-flex items-center gap-2 text-sm text-foreground">
            تعداد نمایش در صفحه
            <select
              value={pageSize}
              onChange={(event) => {
                setPageSize(
                  Number(event.target.value) as (typeof PAGE_SIZE_OPTIONS)[number],
                );
                setPage(1);
              }}
              className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-sm outline-none focus:border-brand"
            >
              {PAGE_SIZE_OPTIONS.map((size) => (
                <option key={size} value={size}>
                  {toPersianDigits(size)}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {error ? (
        <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {Array.from({ length: pageSize }).map((_, index) => (
            <div
              key={`skeleton-${index}`}
              className="h-96 animate-pulse rounded-2xl border border-border bg-white"
            />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="rounded-2xl border border-border bg-white px-4 py-16 text-center text-muted shadow-sm">
          کالایی برای نمایش یافت نشد.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {products.map((product) => (
            <CatalogProductCard key={product.Id} product={product} />
          ))}
        </div>
      )}

      <div className="flex flex-col gap-3 rounded-2xl border border-border bg-white px-4 py-3 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          صفحه {toPersianDigits(page)} از {toPersianDigits(totalPages)}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={page <= 1 || isLoading}
            onClick={() => setPage((current) => Math.max(1, current - 1))}
            className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-border bg-white px-3 py-2 text-sm text-foreground transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-50"
          >
            قبلی
          </button>

          {pageNumbers.map((pageNumber, index) => {
            const previous = pageNumbers[index - 1];
            const showEllipsis =
              previous != null && pageNumber - previous > 1;

            return (
              <span key={pageNumber} className="inline-flex items-center gap-2">
                {showEllipsis ? (
                  <span className="px-1 text-sm text-muted">…</span>
                ) : null}
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => setPage(pageNumber)}
                  className={`inline-flex min-w-9 cursor-pointer items-center justify-center rounded-xl px-2.5 py-2 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                    pageNumber === page
                      ? "bg-brand text-white"
                      : "border border-border bg-white text-foreground hover:bg-surface"
                  }`}
                >
                  {toPersianDigits(pageNumber)}
                </button>
              </span>
            );
          })}

          <button
            type="button"
            disabled={page >= totalPages || isLoading}
            onClick={() =>
              setPage((current) => Math.min(totalPages, current + 1))
            }
            className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-border bg-white px-3 py-2 text-sm text-foreground transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-50"
          >
            بعدی
          </button>
        </div>
      </div>
    </div>
  );
}
