import ProductPage from "@/Presentation/Panel/Shop/ProductPage/ProductPage";
import type { ProductOrderPanelSearchParams } from "@/Presentation/Panel/Shop/ProductPage/ProductOrderPanel";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
  searchParams: Promise<ProductOrderPanelSearchParams>;
};

export default function PanelShopProductPage({
  params,
  searchParams,
}: PageProps) {
  return <ProductPage params={params} searchParams={searchParams} />;
}
