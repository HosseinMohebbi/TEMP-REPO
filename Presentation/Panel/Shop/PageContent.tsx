import { connection } from "next/server";
import { GetAllProductsService } from "@/Application/Products/Services/GetAllProductsService";
import { ProductMainCategoriesService } from "@/Application/Products/Services/ProductMainCategoriesService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import CategoriesBar from "./CategoriesBar";
import PageNavigation from "./PageNavigation";
import PaginationOptions from "./PaginationOptions";
import ProductsContainer from "./ProductsContainer";
import SearchBar from "./SearchBar";

const PAGE_SIZE_OPTIONS = [8, 12, 16, 24] as const;

export type ShopSearchParams = {
  search?: string;
  categoryId?: string;
  page?: string;
  pageCount?: string;
};

type PageContentProps = {
  searchParams?: ShopSearchParams;
};

function resolvePageCount(value: string | undefined): number {
  const parsed = Number(value);
  return PAGE_SIZE_OPTIONS.includes(
    parsed as (typeof PAGE_SIZE_OPTIONS)[number],
  )
    ? parsed
    : 8;
}

const PageContent = async ({ searchParams = {} }: PageContentProps) => {
  await connection();

  const search = searchParams.search?.trim() ?? "";
  const categoryRaw = searchParams.categoryId
    ? Number(searchParams.categoryId)
    : NaN;
  const categoryId =
    Number.isFinite(categoryRaw) && categoryRaw > 0 ? categoryRaw : null;
  const page = Math.max(1, Number(searchParams.page) || 1);
  const pageCount = resolvePageCount(searchParams.pageCount);

  const http = new HttpServer();

  let products: Awaited<
    ReturnType<GetAllProductsService["GetAll"]>
  >["Items"] = [];
  let totalPages = 1;
  let totalCount = 0;
  let categories: Awaited<
    ReturnType<ProductMainCategoriesService["GetAll"]>
  > = [];
  let error: string | null = null;

  try {
    const [productsResult, categoriesResult] = await Promise.all([
      new GetAllProductsService(http).GetAll({
        SearchQuery: search || undefined,
        MainCategoryId: categoryId ?? undefined,
        Page: page,
        PageSize: pageCount,
      }),
      new ProductMainCategoriesService(http).GetAll(),
    ]);

    products = productsResult.Items;
    totalPages = Math.max(productsResult.TotalPages, 1);
    totalCount = productsResult.TotalCount;
    categories = categoriesResult;
  } catch (loadError) {
    error =
      loadError instanceof Error
        ? loadError.message
        : "بارگذاری فروشگاه کالاها ناموفق بود.";
  }

  const rangeStart = totalCount === 0 ? 0 : (page - 1) * pageCount + 1;
  const rangeEnd = Math.min(page * pageCount, totalCount);

  return (
    <div className="space-y-5">
      <SearchBar
        search={search}
        categoryId={categoryId}
        pageCount={pageCount}
        placeholder="جستجوی کالا..."
      />

      <CategoriesBar
        categories={categories}
        search={search}
        categoryId={categoryId}
        pageCount={pageCount}
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          {toPersianDigits(rangeStart)} تا {toPersianDigits(rangeEnd)} از{" "}
          {toPersianDigits(totalCount)} کالا
        </p>
        <PaginationOptions
          search={search}
          categoryId={categoryId}
          pageCount={pageCount}
        />
      </div>

      {error ? (
        <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      <ProductsContainer products={products} />

      <PageNavigation
        page={page}
        totalPages={totalPages}
        search={search}
        categoryId={categoryId}
        pageCount={pageCount}
      />
    </div>
  );
};

export default PageContent;
