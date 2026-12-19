import ProductPageContent from "./ProductPageContent";
import ProductPageHeader from "./ProductPageHeader";
import type { ProductOrderPanelSearchParams } from "./ProductOrderPanel";

export type ProductPageBodyProps = {
  params: Promise<{
    id: string;
  }>;
  searchParams: Promise<ProductOrderPanelSearchParams>;
};

const ProductPageBody = async ({
  params,
  searchParams,
}: ProductPageBodyProps) => {
  const { id } = await params;
  const productId = Number(id);
  const resolvedSearchParams = await searchParams;

  if (!Number.isFinite(productId) || productId <= 0) {
    return (
      <div className="space-y-5">
        <ProductPageHeader />
        <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
          شناسه کالا نامعتبر است.
        </p>
      </div>
    );
  }

  return (
    <ProductPageContent
      productId={productId}
      searchParams={resolvedSearchParams}
    />
  );
};

export default ProductPageBody;
