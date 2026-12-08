import { Suspense } from "react";
import { ProductDetailsPage } from "@/Presentation/Panel/Products/ProductDetailsPage";

type ProductDetailsRouteProps = {
  params: Promise<{
    productId: string;
  }>;
};

function ProductDetailsFallback() {
  return (
    <div className="rounded-2xl border border-border bg-white px-4 py-10 text-center text-sm text-muted shadow-sm">
      در حال بارگذاری جزئیات کالا...
    </div>
  );
}

async function ProductDetailsContent({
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

export default function PanelProductDetailsPage({
  params,
}: ProductDetailsRouteProps) {
  return (
    <Suspense fallback={<ProductDetailsFallback />}>
      <ProductDetailsContent params={params} />
    </Suspense>
  );
}
