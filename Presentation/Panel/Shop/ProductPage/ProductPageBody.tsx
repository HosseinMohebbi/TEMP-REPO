import ProductPageContent from "./ProductPageContent";
import ProductPageHeader from "./ProductPageHeader";

export type ProductPageBodyProps = {
  params: Promise<{
    id: string;
  }>;
};

const ProductPageBody = async ({ params }: ProductPageBodyProps) => {
  const { id } = await params;
  const productId = Number(id);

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

  return <ProductPageContent productId={productId} />;
};

export default ProductPageBody;
