import { Suspense } from "react";
import ProductFallback from "./ProductFallback";
import ProductPageBody from "./ProductPageBody";
import type { ProductOrderPanelSearchParams } from "./ProductOrderPanel";

export type ProductPageProps = {
  params: Promise<{
    id: string;
  }>;
  searchParams: Promise<ProductOrderPanelSearchParams>;
};

const ProductPage = ({ params, searchParams }: ProductPageProps) => {
  return (
    <Suspense fallback={<ProductFallback />}>
      <ProductPageBody params={params} searchParams={searchParams} />
    </Suspense>
  );
};

export default ProductPage;
