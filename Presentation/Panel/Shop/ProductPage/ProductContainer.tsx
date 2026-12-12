import { connection } from "next/server";
import { GetProductForShopService } from "@/Application/Products/Services/GetProductForShopService";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import ImageContainer from "./ImageContainer";
import OrderDetail from "./OrderDetail";
import OtherOptions from "./OtherOptions";

export type ProductContainerProps = {
  productId: number;
  className?: string;
};

function isHangingPromiseRejection(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "digest" in error &&
    (error as { digest?: string }).digest === "HANGING_PROMISE_REJECTION"
  );
}

const ProductContainer = async ({
  productId,
  className = "",
}: ProductContainerProps) => {
  await connection();

  let error: string | null = null;
  let product: Awaited<
    ReturnType<GetProductForShopService["GetForShop"]>
  > | null = null;

  try {
    product = await new GetProductForShopService(new HttpServer()).GetForShop({
      ProductId: productId,
    });
  } catch (loadError) {
    if (isHangingPromiseRejection(loadError)) {
      throw loadError;
    }

    error =
      loadError instanceof Error
        ? loadError.message
        : "بارگذاری جزئیات کالا ناموفق بود.";
  }

  if (error || !product) {
    return (
      <div className="rounded-2xl border border-border bg-white px-4 py-10 text-center text-sm text-red-700 shadow-sm">
        {error ?? "کالا یافت نشد."}
      </div>
    );
  }

  return (
    <section
      className={`overflow-hidden rounded-3xl border border-border bg-white p-4 shadow-sm sm:p-6 ${className}`}
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-8">
        <ImageContainer
          alt={product.Name}
          images={product.Images.map((image) => ({
            id: image.Id,
            FileId: image.FileId,
            isMain: image.IsMain,
          }))}
        />

        <OrderDetail
          category={product.Category?.Name}
          subCategory={product.SubCategory?.Name}
          productName={product.Name}
          description={product.Description}
          brands={product.Brands.map((item) => ({
            id: item.Id,
            name: item.Name,
          }))}
          type={
            product.SubCategoryType?.Name?.trim() || product.Type || ""
          }
          serviceGroupCost={product.ServiceCostGroup?.Price ?? null}
        />
      </div>

      <OtherOptions
        className="mt-5"
        productUnit="تکی"
        specifics="نو، سالم و قابل استفاده"
      />
    </section>
  );
};

export default ProductContainer;
