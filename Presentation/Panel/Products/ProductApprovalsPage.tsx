"use client";

import {
  useEffect,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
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
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import DropDownField from "@/Presentation/Panel/ui/DropDownField";
import InputField from "@/Presentation/Panel/ui/InputField";
import { ApproveProductConfirmModal } from "./ApproveProductConfirmModal";
import ProductApprovalsContainerHeader from "./ProductApprovalsContainerHeader";
import ProductApprovalsContainerItem from "./ProductApprovalsContainerItem";
import {
  ProductPriceModal,
  type ProductPriceValues,
} from "./ProductPriceModal";

const PAGE_SIZE_OPTIONS = [5, 10, 15, 20] as const;

const EMPTY_FILTERS: CreateProductFormData = {
  SearchQuery: "",
  MainCategoryId: "",
  SubCategoryId: "",
  ServiceCostCategoryId: "",
};

type DraftPrices = Record<number, ProductPriceValues>;

function getScalar(value: CreateProductFormData[string] | undefined): string {
  if (value == null || typeof value === "object") {
    return "";
  }

  return String(value);
}

function getOptionalId(
  value: CreateProductFormData[string] | undefined,
): number | undefined {
  if (typeof value === "number" && Number.isFinite(value) && value > 0) {
    return value;
  }

  const parsed = Number(getScalar(value));
  return Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;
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
  const [subCategoriesFor, setSubCategoriesFor] = useState<number | "">("");
  const [serviceCostCategories, setServiceCostCategories] = useState<
    ServiceCostCategoryItemDTO[]
  >([]);

  const [filterState, setFilterState] =
    useState<CreateProductFormData>(EMPTY_FILTERS);
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<(typeof PAGE_SIZE_OPTIONS)[number]>(
    10,
  );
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

  const mainCategoryId = getOptionalId(filterState.MainCategoryId);
  const subCategoryId = getOptionalId(filterState.SubCategoryId);
  const serviceCostCategoryId = getOptionalId(
    filterState.ServiceCostCategoryId,
  );

  const visibleSubCategories =
    subCategoriesFor === mainCategoryId ? subCategories : [];

  const setFilterStateSafe: Dispatch<SetStateAction<CreateProductFormData>> = (
    action,
  ) => {
    setFilterState((previous) => {
      const next = typeof action === "function" ? action(previous) : action;

      if (next.MainCategoryId !== previous.MainCategoryId) {
        setPage(1);
        return {
          ...next,
          SubCategoryId: "",
        };
      }

      if (
        next.SubCategoryId !== previous.SubCategoryId ||
        next.ServiceCostCategoryId !== previous.ServiceCostCategoryId
      ) {
        setPage(1);
      }

      return next;
    });
  };

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const nextSearch = getScalar(filterState.SearchQuery).trim();
      setDebouncedSearch(nextSearch);
      setPage(1);
    }, 350);

    return () => window.clearTimeout(timer);
  }, [filterState.SearchQuery]);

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
      setSubCategories([]);
      setSubCategoriesFor("");
      return;
    }

    let cancelled = false;

    const loadSubCategories = async () => {
      try {
        const items = await new ProductSubCategoriesService(
          new HttpClient(),
        ).GetAll(mainCategoryId);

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
      setIsLoading(true);
      setError(null);

      try {
        const result = await new GetAllProductsService(new HttpClient()).GetAll(
          {
            Status: ProductStatus.PENDING,
            SearchQuery: debouncedSearch || undefined,
            MainCategoryId: mainCategoryId,
            SubCategoryId: subCategoryId,
            ServiceCostCategoryId: serviceCostCategoryId,
            Page: page,
            PageSize: pageSize,
          },
        );

        if (cancelled) {
          return;
        }

        setProducts(result.Items);
        setPage(result.Page);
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

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1,
  ).filter((pageNumber) => {
    if (totalPages <= 7) {
      return true;
    }
    if (pageNumber === 1 || pageNumber === totalPages) {
      return true;
    }
    return Math.abs(pageNumber - page) <= 1;
  });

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
        <p className="panel-entity-subtitle">
          لیست کالاهای در انتظار تأیید و انتشار
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-white p-4 shadow-sm">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <InputField
            label="نام کالا"
            name="SearchQuery"
            placeholder="جستجوی نام کالا..."
            state={filterState}
            setter={setFilterStateSafe}
          />

          <DropDownField
            label="دسته اصلی"
            name="MainCategoryId"
            placeholder="همه دسته‌ها"
            options={mainCategories.map((category) => ({
              id: category.Id,
              name: category.Name,
            }))}
            state={filterState}
            setter={setFilterStateSafe}
          />

          <DropDownField
            label="زیرگروه"
            name="SubCategoryId"
            placeholder="همه زیرگروه‌ها"
            options={visibleSubCategories.map((item) => ({
              id: item.Id,
              name: item.Name,
            }))}
            state={filterState}
            setter={setFilterStateSafe}
            disabled={!mainCategoryId}
          />

          <DropDownField
            label="رده هزینه خدمت"
            name="ServiceCostCategoryId"
            placeholder="همه رده‌ها"
            options={serviceCostCategories.map((item) => ({
              id: item.Id,
              name: item.Name,
            }))}
            state={filterState}
            setter={setFilterStateSafe}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          مجموع {toPersianDigits(totalCount)} کالا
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

      <div className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
        <div className="overflow-x-auto rounded-xl border border-border">
          <div className="w-full min-w-[72rem]">
            <ProductApprovalsContainerHeader />
            {isLoading ? (
              <p className="px-4 py-8 text-center text-sm text-muted">
                در حال بارگذاری...
              </p>
            ) : products.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-muted">
                کالایی در انتظار تأیید نیست.
              </p>
            ) : (
              products.map((product) => {
                const hasPrice = Boolean(draftPrices[product.Id]);

                return (
                  <ProductApprovalsContainerItem
                    key={product.Id}
                    productName={product.ProductName}
                    productCode={product.ProductCode}
                    mainCategoryName={product.MainCategory?.Name ?? null}
                    subCategoryName={product.SubCategory?.Name ?? null}
                    audienceGroup={product.AudienceGroup}
                    productUnit={product.ProductUnit}
                    brandName={product.ProductBrand?.Name ?? null}
                    type={
                      product.SubCategoryType?.Name?.trim() ||
                      product.Type ||
                      ""
                    }
                    status={product.Status}
                    mainImageFileId={product.MainImageFileId}
                    hasPrice={hasPrice}
                    onApprove={() => {
                      setApproveFeedback(null);
                      if (!draftPrices[product.Id]) {
                        setPricingProduct(product);
                        return;
                      }
                      setApprovingProduct(product);
                    }}
                    onSetPrice={() => setPricingProduct(product)}
                  />
                );
              })
            )}
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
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
                <span
                  key={pageNumber}
                  className="inline-flex items-center gap-2"
                >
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
          setStatusMessage(
            "ارزش و بهای کالا ذخیره شد. اکنون می‌توانید تأیید و انتشار را انجام دهید.",
          );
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
