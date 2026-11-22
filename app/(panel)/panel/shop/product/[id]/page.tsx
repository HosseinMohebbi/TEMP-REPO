import ProductPage from "@/presentation/Panel/Shop/ProductPage/ProductPage";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default function PanelShopProductPage({ params }: PageProps) {
  return <ProductPage params={params} />;
}
