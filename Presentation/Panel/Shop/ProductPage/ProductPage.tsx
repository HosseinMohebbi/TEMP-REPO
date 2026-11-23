import { Suspense } from "react";
import ProductFallback from "./ProductFallback";
import ProductPageBody from "./ProductPageBody";

export type ProductPageProps = {
  params: Promise<{
    id: string;
  }>;
};

const ProductPage = ({ params }: ProductPageProps) => {
  return (
    <Suspense fallback={<ProductFallback />}>
      <ProductPageBody params={params} />
    </Suspense>
  );
};

export default ProductPage;
