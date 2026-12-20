"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { ProductStatus } from "@/Application/Domain/Enums/ProductStatus";
import type {
  CreateProductFormData,
  CreateProductFormDataValue,
} from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import type { GetAllProductsItemServiceOutputDTO } from "@/Application/Products/DTOs/Output/GetAllProductsServiceOutputDTO";
import { GetAllProductsService } from "@/Application/Products/Services/GetAllProductsService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import ProductContainer from "./ProductContainer";
import SearchAndFilters, {
  type ProductPickerFilters,
} from "./SearchAndFilters";
import SelectedProducts from "./SelectedProducts";

type ProductPickerProps = {
  label: string;
  name: string;
  state: CreateProductFormData;
  setter: Dispatch<SetStateAction<CreateProductFormData>>;
  className?: string;
  secondName?: string;
  required?: boolean;
  disabled?: boolean;
  validationMessage?: string;
};

const DEFAULT_FILTERS: ProductPickerFilters = {
  SearchQuery: "",
  Status: String(ProductStatus.APPROVED) as ProductPickerFilters["Status"],
  PageSize: 10,
};

const isNestedRecord = (
  value: CreateProductFormDataValue | undefined,
): value is Record<string, string | number | number[]> =>
  value != null && typeof value === "object" && !Array.isArray(value);

const getSelectedIds = (
  state: CreateProductFormData,
  name: string,
  secondName?: string,
): number[] => {
  const raw = state[name];

  if (secondName) {
    if (isNestedRecord(raw)) {
      const nested = raw[secondName];
      return Array.isArray(nested)
        ? nested.filter((item): item is number => typeof item === "number")
        : [];
    }

    return [];
  }

  if (Array.isArray(raw)) {
    return raw.filter((item): item is number => typeof item === "number");
  }

  return [];
};

const setSelectedIds = (
  setter: Dispatch<SetStateAction<CreateProductFormData>>,
  name: string,
  secondName: string | undefined,
  nextIds: number[],
) => {
  setter((prev) => {
    if (secondName) {
      const existing = prev[name];
      const nested = isNestedRecord(existing) ? existing : {};

      return {
        ...prev,
        [name]: {
          ...nested,
          [secondName]: nextIds,
        },
      };
    }

    return {
      ...prev,
      [name]: nextIds,
    };
  });
};

export default function ProductPicker({
  label,
  name,
  state,
  setter,
  className,
  secondName,
  required = false,
  disabled = false,
  validationMessage,
}: ProductPickerProps) {
  const [touched, setTouched] = useState(false);
  const [filters, setFilters] = useState<ProductPickerFilters>(DEFAULT_FILTERS);
  const [appliedFilters, setAppliedFilters] =
    useState<ProductPickerFilters>(DEFAULT_FILTERS);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [products, setProducts] = useState<GetAllProductsItemServiceOutputDTO[]>(
    [],
  );
  const [selectedProductsMap, setSelectedProductsMap] = useState<
    Record<number, GetAllProductsItemServiceOutputDTO>
  >({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedIds = getSelectedIds(state, name, secondName);
  const isEmpty = selectedIds.length === 0;
  const isInvalid = required && isEmpty;
  const showValidation = touched && isInvalid;

  const selectedProducts = useMemo(
    () =>
      selectedIds.map(
        (id) =>
          selectedProductsMap[id] ?? {
            Id: id,
            ProductName: `کالا ${id}`,
            ProductCode: null,
            MainCategory: null,
            SubCategory: null,
            SubCategoryType: null,
            AudienceGroup: null,
            ProductUnit: null,
            ProductBrand: null,
            ServiceCostCategory: null,
            ServiceCost: null,
            Type: "",
            Status: null,
            MainImageFileId: null,
            OurPrice: null,
            RealPrice: null,
            AvailableCount: null,
            IsAvailable: null,
          },
      ),
    [selectedIds, selectedProductsMap],
  );

  const loadProducts = useCallback(
    async (targetPage: number, nextFilters: ProductPickerFilters) => {
      setIsLoading(true);
      setError(null);

      try {
        const statusValue =
          nextFilters.Status === ""
            ? undefined
            : (Number(nextFilters.Status) as ProductStatus);

        const result = await new GetAllProductsService(new HttpClient()).GetAll({
          SearchQuery: nextFilters.SearchQuery.trim() || undefined,
          Status: statusValue,
          AdminList: true,
          Page: targetPage,
          PageSize: nextFilters.PageSize,
        });

        setProducts(result.Items);
        setPage(result.Page);
        setTotalPages(Math.max(result.TotalPages, 1));
        setSelectedProductsMap((current) => {
          const next = { ...current };
          for (const product of result.Items) {
            if (selectedIds.includes(product.Id)) {
              next[product.Id] = product;
            }
          }
          return next;
        });
      } catch (loadError) {
        setProducts([]);
        setError(
          loadError instanceof Error
            ? loadError.message
            : "جستجوی کالاها ناموفق بود.",
        );
      } finally {
        setIsLoading(false);
      }
    },
    [selectedIds],
  );

  useEffect(() => {
    void loadProducts(1, DEFAULT_FILTERS);
    // بارگذاری اولیه فقط یک‌بار هنگام mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = () => {
    setTouched(true);
    setAppliedFilters(filters);
    setPage(1);
    void loadProducts(1, filters);
  };

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    void loadProducts(nextPage, appliedFilters);
  };

  const handleSelect = (product: GetAllProductsItemServiceOutputDTO) => {
    if (disabled || selectedIds.includes(product.Id)) {
      return;
    }

    setTouched(true);
    setSelectedProductsMap((current) => ({
      ...current,
      [product.Id]: product,
    }));
    setSelectedIds(setter, name, secondName, [...selectedIds, product.Id]);
  };

  const handleRemove = (productId: number) => {
    if (disabled) {
      return;
    }

    setTouched(true);
    setSelectedIds(
      setter,
      name,
      secondName,
      selectedIds.filter((id) => id !== productId),
    );
  };

  return (
    <div className={`flex w-full flex-col gap-3 ${className ?? ""}`}>
      <span className="text-sm font-medium text-foreground">
        {label}
        {required ? <span className="text-red-500"> *</span> : null}
      </span>

      <SearchAndFilters
        filters={filters}
        onChange={setFilters}
        onSearch={handleSearch}
        disabled={disabled}
        isLoading={isLoading}
      />

      <ProductContainer
        products={products}
        selectedIds={selectedIds}
        disabled={disabled}
        isLoading={isLoading}
        error={error}
        page={page}
        totalPages={totalPages}
        onSelect={handleSelect}
        onPageChange={handlePageChange}
      />

      <div className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-foreground">
          کالاهای انتخاب‌شده
        </span>
        <SelectedProducts
          products={selectedProducts}
          disabled={disabled}
          onRemove={handleRemove}
        />
      </div>

      <input
        type="hidden"
        name={secondName ? `${name}.${secondName}` : name}
        value={selectedIds.join(",")}
        readOnly
      />

      {showValidation && validationMessage ? (
        <span className="text-xs text-red-500">{validationMessage}</span>
      ) : null}
    </div>
  );
}
