import { ProductDetailsPage } from "@/Presentation/Panel/Products/ProductDetailsPage";

type ProductDetailsRouteProps = {
  params: Promise<{
    productId: string;
  }>;
};

export default async function PanelProductDetailsPage({
  params,
}: ProductDetailsRouteProps) {
  const { productId } = await params;
  const parsedProductId = Number(productId);

  if (!Number.isFinite(parsedProductId) || parsedProductId <= 0) {
    return (
      <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
        شناسه کالا نامعتبر است.
      </p>
    );
  }

  return <ProductDetailsPage productId={parsedProductId} />;
}
