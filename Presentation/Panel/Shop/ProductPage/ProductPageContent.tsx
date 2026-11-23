import { GetProductForShopService } from "@/Application/Products/Services/GetProductForShopService";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import ProductContainer from "./ProductContainer";
import ProductOrderPanel from "./ProductOrderPanel";
import ProductPageHeader from "./ProductPageHeader";

function joinNames(items: Array<{ Name: string }> | undefined): string {
  const names = (items ?? [])
    .map((item) => item.Name?.trim())
    .filter((name): name is string => Boolean(name));
  return names.length > 0 ? names.join(", ") : "—";
}

export type ProductPageContentProps = {
  productId: number;
};

const ProductPageContent = async ({ productId }: ProductPageContentProps) => {
  let serviceGroupCost = 0;
  let productInfo = {
    name: "",
    imageFileId: null as number | null,
    unitCount: 1,
    brand: "—",
    model: "—",
    material: "—",
    colors: [] as Array<{ id: number; name: string }>,
    sizes: [] as Array<{ id: number; name: string }>,
  };

  try {
    const product = await new GetProductForShopService(
      new HttpServer(),
    ).GetForShop({ ProductId: productId });
    serviceGroupCost = product.ServiceCostGroup?.Price ?? 0;
    const mainImage =
      product.Images.find((image) => image.IsMain) ?? product.Images[0];
    productInfo = {
      name: product.Name ?? "",
      imageFileId: mainImage?.FileId ?? null,
      unitCount: 1,
      brand: joinNames(product.Brands),
      model: product.Type?.trim() || "—",
      material: "—",
      colors: (product.Colors ?? [])
        .filter((item) => Number.isFinite(item.Id) && item.Id > 0)
        .map((item) => ({
          id: item.Id,
          name: item.Name?.trim() || `رنگ ${item.Id}`,
        })),
      sizes: (product.Sizes ?? [])
        .filter((item) => Number.isFinite(item.Id) && item.Id > 0)
        .map((item) => ({
          id: item.Id,
          name: item.Name?.trim() || `سایز ${item.Id}`,
        })),
    };
  } catch {
    serviceGroupCost = 0;
  }

  return (
    <div className="space-y-5">
      <ProductPageHeader />
      <ProductOrderPanel
        key={productId}
        productId={productId}
        serviceGroupCost={serviceGroupCost}
        productInfo={productInfo}
      >
        <ProductContainer productId={productId} />
      </ProductOrderPanel>
    </div>
  );
};

export default ProductPageContent;
