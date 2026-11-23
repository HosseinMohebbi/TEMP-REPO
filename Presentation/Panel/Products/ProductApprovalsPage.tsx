"use client";

import { useEffect, useState, type SetStateAction } from "react";
import type { ProductSubCategoryItemDTO } from "@/Application/Attributes/Services/ProductSubCategoriesService";
import { ProductSubCategoriesService } from "@/Application/Attributes/Services/ProductSubCategoriesService";
import type { ServiceCostCategoryItemDTO } from "@/Application/Attributes/Services/ServiceCostCategoriesService";
import { ServiceCostCategoriesService } from "@/Application/Attributes/Services/ServiceCostCategoriesService";
import { ProductStatus } from "@/Application/Domain/Enums/ProductStatus";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import type { GetAllProductsItemServiceOutputDTO } from "@/Application/Products/DTOs/Output/GetAllProductsServiceOutputDTO";
import { ApproveProductService } from "@/Application/Products/Services/ApproveProductService";
import { GetAllProductsService } from "@/Application/Products/Services/GetAllProductsService";
import {
  ProductMainCategoriesService,
  type ProductMainCategoryItemDTO,
} from "@/Application/Products/Services/ProductMainCategoriesService";
import {
  getAudienceGroupLabel,
  getProductStatusLabel,
  getProductUnitLabel,
} from "@/Domain/Contents/ProductContent";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import ImageHandler from "@/Presentation/components/ImageHandler";
import DropDownField from "@/Presentation/Panel/ui/DropDownField";
import InputField from "@/Presentation/Panel/ui/InputField";
import { ApproveProductConfirmModal } from "./ApproveProductConfirmModal";
import {
  ProductPriceModal,
  type ProductPriceValues,
} from "./ProductPriceModal";

const PAGE_SIZE_OPTIONS = [10, 20, 50] as const;

const INITIAL_FILTER_STATE: CreateProductFormData = {
  SearchQuery: "",
  MainCategoryId: "",
  SubCategoryId: "",
  ServiceCostCategoryId: "",
};

function getFilterScalar(value: CreateProductFormData[string] | undefined) {
  if (value == null || typeof value === "object") {
    return "";
  }

  return value;
}

type DraftPrices = Record<number, ProductPriceValues>;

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

export function ProductApprovalsPage() {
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

  const [filterState, setFilterState] =
    useState<CreateProductFormData>(INITIAL_FILTER_STATE);
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<(typeof PAGE_SIZE_OPTIONS)[number]>(
    10,
  );

  const searchQuery = String(getFilterScalar(filterState.SearchQuery));
  const mainCategoryId = String(getFilterScalar(filterState.MainCategoryId));
  const subCategoryId = String(getFilterScalar(filterState.SubCategoryId));
  const serviceCostCategoryId = String(
    getFilterScalar(filterState.ServiceCostCategoryId),
  );

  const setFilterStateWithCascade = (
    action: SetStateAction<CreateProductFormData>,
  ) => {
    setFilterState((prev) => {
      const next = typeof action === "function" ? action(prev) : action;

      if (next.MainCategoryId !== prev.MainCategoryId) {
        queueMicrotask(() => setPage(1));
        return {
          ...next,
          SubCategoryId: "",
        };
      }

      if (
        next.SubCategoryId !== prev.SubCategoryId ||
        next.ServiceCostCategoryId !== prev.ServiceCostCategoryId
      ) {
        queueMicrotask(() => setPage(1));
      }

      return next;
    });
  };
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const [draftPrices, setDraftPrices] = useState<DraftPrices>({});
  const [pricingProduct, setPricingProduct] =
    useState<GetAllProductsItemServiceOutputDTO | null>(null);
  const [approvingProduct, setApprovingProduct] =
    useState<GetAllProductsItemServiceOutputDTO | null>(null);
  const [isApproving, setIsApproving] = useState(false);
  const [approveFeedback, setApproveFeedback] = useState<string | null>(null);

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
            Status: ProductStatus.PENDING,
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
            : "بارگذاری لیست کالاهای در انتظار تأیید ناموفق بود.",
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
    reloadKey,
  ]);

  const handleApprove = async () => {
    if (!approvingProduct) {
      return;
    }

    const prices = draftPrices[approvingProduct.Id];
    if (!prices) {
      setApproveFeedback("ابتدا ارزش و بهای کالا را تعیین کنید.");
      return;
    }

    setIsApproving(true);
    setApproveFeedback(null);

    const result = await new ApproveProductService(new HttpClient()).Approve({
      ProductId: approvingProduct.Id,
      OurPrice: prices.OurPrice,
      RealPrice: prices.RealPrice,
    });

    setIsApproving(false);

    if (!result.Success) {
      setApproveFeedback(result.Message);
      return;
    }

    setStatusMessage(result.Message);
    setDraftPrices((current) => {
      const next = { ...current };
      delete next[approvingProduct.Id];
      return next;
    });
    setApprovingProduct(null);
    setReloadKey((current) => current + 1);
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-bold text-foreground sm:text-xl">
          تأیید و انتشار کالا
        </h1>
        <p className="mt-1 text-sm text-muted">
          ارزش مرجع هر کالا باید پیش از تأیید و انتشار توسط مدیر سیستم ثبت شود.
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-white p-4 shadow-sm">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <InputField
            label="نام کالا"
            name="SearchQuery"
            placeholder="جستجوی نام کالا..."
            state={filterState}
            setter={setFilterStateWithCascade}
          />

          <DropDownField
            label="دسته اصلی"
            name="MainCategoryId"
            placeholder="همه دسته‌ها"
            options={mainCategories.map((category) => ({
              id: category.Id,
              name: toPersianDigits(category.Name),
            }))}
            state={filterState}
            setter={setFilterStateWithCascade}
          />

          <DropDownField
            label="زیرگروه"
            name="SubCategoryId"
            placeholder="همه زیرگروه‌ها"
            disabled={!mainCategoryId}
            options={visibleSubCategories.map((item) => ({
              id: item.Id,
              name: toPersianDigits(item.Name),
            }))}
            state={filterState}
            setter={setFilterStateWithCascade}
          />

          <DropDownField
            label="رده هزینه خدمت"
            name="ServiceCostCategoryId"
            placeholder="همه رده‌ها"
            options={serviceCostCategories.map((item) => ({
              id: item.Id,
              name: toPersianDigits(item.Name),
            }))}
            state={filterState}
            setter={setFilterStateWithCascade}
          />
        </div>
      </div>

      {statusMessage ? (
        <p className="rounded-xl bg-brand-soft px-3 py-2 text-sm text-brand">
          {statusMessage}
        </p>
      ) : null}

      {error ? (
        <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
        <div className="flex flex-col gap-2 border-b border-border px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm font-bold text-foreground">
              لیست کالاهای در انتظار تأیید و انتشار
            </h2>
            <p className="mt-1 text-sm text-muted">
              مجموع: {toPersianDigits(totalCount)} کالا
            </p>
          </div>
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
                  وضعیت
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
                    کالایی در انتظار تأیید نیست.
                  </td>
                </tr>
              ) : (
                products.map((product) => {
                  const hasPrice = Boolean(draftPrices[product.Id]);

                  return (
                    <tr
                      key={product.Id}
                      className="border-b border-border last:border-b-0"
                    >
                      <td className="px-3 py-3 text-foreground sm:px-4">
                        <div className="flex min-w-48 items-center gap-2.5">
                          <ProductThumbnail
                            imageFileId={product.MainImageFileId}
                            name={product.ProductName}
                          />
                          <span className="line-clamp-2">
                            {toPersianDigits(product.ProductName || "—")}
                          </span>
                        </div>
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
                        <span className="inline-flex rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800">
                          {getProductStatusLabel(product.Status)}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-3 py-3 sm:px-4">
                        <div className="flex flex-col items-start gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setApproveFeedback(null);
                              if (!draftPrices[product.Id]) {
                                setPricingProduct(product);
                                return;
                              }
                              setApprovingProduct(product);
                            }}
                            className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-brand px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-brand-dark"
                          >
                            تأیید و انتشار
                          </button>
                          <button
                            type="button"
                            disabled
                            className="cursor-not-allowed text-sm text-sky-700/50"
                          >
                            مشاهده جزئیات
                          </button>
                          <button
                            type="button"
                            onClick={() => setPricingProduct(product)}
                            className="cursor-pointer text-sm text-emerald-700 transition-colors hover:text-emerald-900"
                          >
                            {hasPrice ? "اصلاح ارزش" : "تعیین ارزش/بها"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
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

      <ProductPriceModal
        isOpen={pricingProduct !== null}
        productId={pricingProduct?.Id ?? null}
        productName={pricingProduct?.ProductName ?? ""}
        initialRealPrice={
          pricingProduct ? draftPrices[pricingProduct.Id]?.RealPrice : null
        }
        initialOurPrice={
          pricingProduct ? draftPrices[pricingProduct.Id]?.OurPrice : null
        }
        onClose={() => setPricingProduct(null)}
        onSave={(values) => {
          if (!pricingProduct) {
            return;
          }

          setDraftPrices((current) => ({
            ...current,
            [pricingProduct.Id]: values,
          }));
          setStatusMessage("ارزش و بهای کالا ذخیره شد. اکنون می‌توانید تأیید و انتشار را انجام دهید.");
        }}
      />

      <ApproveProductConfirmModal
        isOpen={approvingProduct !== null}
        productName={approvingProduct?.ProductName ?? ""}
        realPrice={
          approvingProduct
            ? (draftPrices[approvingProduct.Id]?.RealPrice ?? null)
            : null
        }
        ourPrice={
          approvingProduct
            ? (draftPrices[approvingProduct.Id]?.OurPrice ?? null)
            : null
        }
        isSubmitting={isApproving}
        feedback={approveFeedback}
        onClose={() => setApprovingProduct(null)}
        onConfirm={() => {
          void handleApprove();
        }}
      />
    </div>
  );
}
