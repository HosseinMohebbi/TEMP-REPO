import Link from "next/link";
import { Suspense } from "react";
import { GetProductForShopService } from "@/Application/Products/Services/GetProductForShopService";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import ProductContainer from "./ProductContainer";
import ProductOrderPanel from "./ProductOrderPanel";

export type ProductPageProps = {
  params: Promise<{
    id: string;
  }>;
};

const ProductFallback = () => (
  <div className="rounded-2xl border border-border bg-white px-4 py-10 text-center text-sm text-muted shadow-sm">
    در حال بارگذاری جزئیات کالا...
  </div>
);

function ProductPageHeader() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <h1 className="text-lg font-bold text-foreground sm:text-xl">
        مشاهده محصول و انتخاب منبع
      </h1>
      <Link
        href="/panel/shop"
        className="inline-flex h-10 shrink-0 items-center justify-center rounded-xl bg-brand px-4 text-sm font-bold text-white transition-colors hover:bg-brand-dark"
      >
        بازگشت به فروشگاه
      </Link>
    </div>
  );
}

async function ProductPageContent({ productId }: { productId: number }) {
  let serviceGroupCost = 0;

  try {
    const product = await new GetProductForShopService(
      new HttpServer(),
    ).GetForShop({ ProductId: productId });
    serviceGroupCost = product.ServiceCostGroup?.Price ?? 0;
  } catch {
    serviceGroupCost = 0;
  }

  return (
    <div className="space-y-5">
      <ProductPageHeader />
      <ProductOrderPanel
        productId={productId}
        serviceGroupCost={serviceGroupCost}
      >
        <ProductContainer productId={productId} />
      </ProductOrderPanel>
    </div>
  );
}

async function ProductPageBody({ params }: ProductPageProps) {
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
}

const ProductPage = ({ params }: ProductPageProps) => {
  return (
    <Suspense fallback={<ProductFallback />}>
      <ProductPageBody params={params} />
    </Suspense>
  );
};

export default ProductPage;
