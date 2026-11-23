"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FileSpreadsheet, Plus, Search } from "lucide-react";
import type { ProductSubCategoryItemDTO } from "@/Application/Attributes/Services/ProductSubCategoriesService";
import { ProductSubCategoriesService } from "@/Application/Attributes/Services/ProductSubCategoriesService";
import type { ServiceCostCategoryItemDTO } from "@/Application/Attributes/Services/ServiceCostCategoriesService";
import { ServiceCostCategoriesService } from "@/Application/Attributes/Services/ServiceCostCategoriesService";
import type { GetAllProductsItemServiceOutputDTO } from "@/Application/Products/DTOs/Output/GetAllProductsServiceOutputDTO";
import { GetAllProductsService } from "@/Application/Products/Services/GetAllProductsService";
import {
  ProductMainCategoriesService,
  type ProductMainCategoryItemDTO,
} from "@/Application/Products/Services/ProductMainCategoriesService";
import { ProductStatus } from "@/Application/Domain/Enums/ProductStatus";
import {
  getAudienceGroupLabel,
  getProductStatusLabel,
  getProductUnitLabel,
} from "@/Domain/Contents/ProductContent";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import ImageHandler from "@/Presentation/components/ImageHandler";

const PAGE_SIZE_OPTIONS = [10, 20, 50] as const;

const filterFieldClassName =
  "mt-1.5 w-full rounded-xl border border-border bg-white px-3 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-brand";

function ProductThumbnail({
  imageFileId,
  name,
}: {
  imageFileId: number | null;
  name: string;
}) {
  if (!imageFileId) {
    return (
      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-surface text-xs text-muted">
        —
      </span>
    );
  }

  return (
    <ImageHandler
      fileId={imageFileId}
      alt={name}
      width={36}
      height={36}
      className="size-9 shrink-0 rounded-full object-cover"
    />
  );
}

export function ProductsListPage() {
  const [products, setProducts] = useState<GetAllProductsItemServiceOutputDTO[]>(
    [],
  );
  const [mainCategories, setMainCategories] = useState<
    ProductMainCategoryItemDTO[]
  >([]);
  const [subCategories, setSubCategories] = useState<
    ProductSubCategoryItemDTO[]
  >([]);
  const [subCategoriesFor, setSubCategoriesFor] = useState("");
  const [serviceCostCategories, setServiceCostCategories] = useState<
    ServiceCostCategoryItemDTO[]
  >([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [mainCategoryId, setMainCategoryId] = useState("");
  const [subCategoryId, setSubCategoryId] = useState("");
  const [serviceCostCategoryId, setServiceCostCategoryId] = useState("");

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<(typeof PAGE_SIZE_OPTIONS)[number]>(
    10,
  );
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const visibleSubCategories =
    subCategoriesFor === mainCategoryId ? subCategories : [];

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(searchQuery.trim());
      setPage(1);
    }, 350);

    return () => window.clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    let cancelled = false;
    const http = new HttpClient();

    void Promise.all([
      new ProductMainCategoriesService(http).GetAll(),
      new ServiceCostCategoriesService(http).GetAll(),
    ])
      .then(([categories, costCategories]) => {
        if (cancelled) {
          return;
        }
        setMainCategories(categories);
        setServiceCostCategories(costCategories);
      })
      .catch((loadError) => {
        if (cancelled) {
          return;
        }
        setError(
          loadError instanceof Error
            ? loadError.message
            : "بارگذاری فیلترها ناموفق بود.",
        );
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!mainCategoryId) {
      return;
    }

    let cancelled = false;

    const loadSubCategories = async () => {
      try {
        const items = await new ProductSubCategoriesService(
          new HttpClient(),
        ).GetAll(Number(mainCategoryId));

        if (!cancelled) {
          setSubCategories(items);
          setSubCategoriesFor(mainCategoryId);
        }
      } catch {
        if (!cancelled) {
          setSubCategories([]);
          setSubCategoriesFor(mainCategoryId);
        }
      }
    };

    void loadSubCategories();

    return () => {
      cancelled = true;
    };
  }, [mainCategoryId]);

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
        const result = await new GetAllProductsService(new HttpClient()).GetAll(
          {
            AdminList: true,
            SearchQuery: debouncedSearch || undefined,
            MainCategoryId: mainCategoryId
              ? Number(mainCategoryId)
              : undefined,
            SubCategoryId: subCategoryId ? Number(subCategoryId) : undefined,
            ServiceCostCategoryId: serviceCostCategoryId
              ? Number(serviceCostCategoryId)
              : undefined,
            Page: page,
            PageSize: pageSize,
          },
        );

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
            : "بارگذاری لیست کالاها ناموفق بود.",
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
  }, [
    debouncedSearch,
    mainCategoryId,
    subCategoryId,
    serviceCostCategoryId,
    page,
    pageSize,
  ]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <h1 className="text-lg font-bold text-foreground sm:text-xl">
          لیست کالاها
        </h1>

        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <button
            type="button"
            disabled
            title="به‌زودی"
            className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-brand-dark px-4 py-2.5 text-sm font-medium text-white opacity-70 sm:w-auto"
          >
            <FileSpreadsheet className="size-4" aria-hidden strokeWidth={2} />
            خروجی اکسل
          </button>

          <Link
            href="/panel/createnewproduct"
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark sm:w-auto"
          >
            <Plus className="size-4" aria-hidden strokeWidth={2} />
            تعریف کالای جدید
          </Link>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-white p-4 shadow-sm">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <label className="block text-sm font-bold text-foreground">
            نام کالا
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted"
                aria-hidden
                strokeWidth={1.8}
              />
              <input
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="جستجوی نام کالا..."
                className={`${filterFieldClassName} pr-10`}
              />
            </div>
          </label>

          <label className="block text-sm font-bold text-foreground">
            دسته اصلی
            <select
              value={mainCategoryId}
              onChange={(event) => {
                setMainCategoryId(event.target.value);
                setSubCategoryId("");
                setPage(1);
              }}
              className={filterFieldClassName}
            >
              <option value="">همه دسته‌ها</option>
              {mainCategories.map((category) => (
                <option key={category.Id} value={category.Id}>
                  {toPersianDigits(category.Name)}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-sm font-bold text-foreground">
            زیرگروه
            <select
              value={subCategoryId}
              disabled={!mainCategoryId}
              onChange={(event) => {
                setSubCategoryId(event.target.value);
                setPage(1);
              }}
              className={filterFieldClassName}
            >
              <option value="">همه زیرگروه‌ها</option>
              {visibleSubCategories.map((item) => (
                <option key={item.Id} value={item.Id}>
                  {toPersianDigits(item.Name)}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-sm font-bold text-foreground">
            رده هزینه خدمت
            <select
              value={serviceCostCategoryId}
              onChange={(event) => {
                setServiceCostCategoryId(event.target.value);
                setPage(1);
              }}
              className={filterFieldClassName}
            >
              <option value="">همه رده‌ها</option>
              {serviceCostCategories.map((item) => (
                <option key={item.Id} value={item.Id}>
                  {toPersianDigits(item.Name)}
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

      <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
        <div className="flex flex-col gap-2 border-b border-border px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            مجموع: {toPersianDigits(totalCount)} کالا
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

        <div className="-mx-px overflow-x-auto">
          <table className="min-w-6xl w-full text-sm">
            <thead className="bg-surface text-foreground">
              <tr className="border-b border-border">
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  نام کالا
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  کد کالا
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  دسته اصلی
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  زیرگروه
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  گروه استفاده کننده
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  واحد
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  برند
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  مدل
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  وضعیت انتشار
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  عملیات
                </th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td
                    colSpan={10}
                    className="px-4 py-10 text-center text-muted"
                  >
                    در حال بارگذاری...
                  </td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td
                    colSpan={10}
                    className="px-4 py-10 text-center text-muted"
                  >
                    کالایی یافت نشد.
                  </td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr
                    key={product.Id}
                    className="border-b border-border last:border-b-0"
                  >
                    <td className="px-3 py-3 text-foreground sm:px-4">
                      <Link
                        href={`/panel/products/${product.Id}`}
                        className="flex min-w-48 items-center gap-2.5 transition-colors hover:text-brand"
                      >
                        <ProductThumbnail
                          imageFileId={product.MainImageFileId}
                          name={product.ProductName}
                        />
                        <span className="line-clamp-2 underline-offset-2 hover:underline">
                          {toPersianDigits(product.ProductName || "—")}
                        </span>
                      </Link>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {toPersianDigits(product.ProductCode || "—")}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {toPersianDigits(product.MainCategory?.Name || "—")}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {toPersianDigits(product.SubCategory?.Name || "—")}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {getAudienceGroupLabel(product.AudienceGroup)}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {getProductUnitLabel(product.ProductUnit)}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {toPersianDigits(product.ProductBrand?.Name || "—")}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {toPersianDigits(product.Type || "—")}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 sm:px-4">
                      <span
                        className={`inline-flex rounded-lg px-2.5 py-1 text-xs font-medium ${
                          product.Status === ProductStatus.PENDING
                            ? "bg-amber-50 text-amber-800"
                            : product.Status === ProductStatus.APPROVED
                              ? "bg-brand-soft text-brand"
                              : product.Status === ProductStatus.REJECTED
                                ? "bg-red-50 text-red-700"
                                : "bg-surface text-muted"
                        }`}
                      >
                        {getProductStatusLabel(product.Status)}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 sm:px-4">
                      <div className="flex flex-col items-start gap-1">
                        <button
                          type="button"
                          disabled
                          className="cursor-not-allowed text-sm text-muted"
                        >
                          ویرایش
                        </button>
                        <button
                          type="button"
                          disabled
                          className="cursor-not-allowed text-sm text-brand/60"
                        >
                          تعیین ارزش/بها
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-3 border-t border-border px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            صفحه {toPersianDigits(page)} از {toPersianDigits(totalPages)}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page <= 1 || isLoading}
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-border bg-white px-3 py-2 text-sm text-foreground transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-50"
            >
              قبلی
            </button>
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
    </div>
  );
}
