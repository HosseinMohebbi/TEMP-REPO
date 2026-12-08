import { GetAdminStockProductDetailsService } from "@/Application/Stocks/Services/GetAdminStockProductDetailsService";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import Barcode from "@/Presentation/Panel/AdminStock/Product/Barcode";
import CategoriesPeer from "@/Presentation/Panel/AdminStock/Product/CategoriesPeer";
import DetailsContainer from "@/Presentation/Panel/AdminStock/Product/DetailsContainer";
import ImageContainer from "@/Presentation/Panel/AdminStock/Product/ImageContainer";
import MainInfo from "@/Presentation/Panel/AdminStock/Product/MainInfo";
import ReceiptHistory from "@/Presentation/Panel/AdminStock/Product/ReceiptHistory";
import StockDetail from "@/Presentation/Panel/AdminStock/Product/StockDetail";
import StoragePositions from "@/Presentation/Panel/AdminStock/Product/StoragePositions";

type ProductProps = {
  productId: number;
  receiptPage?: number;
  storagePage?: number;
};

const Product = async ({
  productId,
  receiptPage = 1,
  storagePage = 1,
}: ProductProps) => {
  let errorMessage: string | null = null;
  let details: Awaited<
    ReturnType<GetAdminStockProductDetailsService["GetDetails"]>
  > | null = null;

  try {
    details = await new GetAdminStockProductDetailsService(
      new HttpServer(),
    ).GetDetails({ ProductId: productId });
  } catch (error) {
    errorMessage =
      error instanceof Error
        ? error.message
        : "دریافت اطلاعات محصول ناموفق بود.";
  }

  if (errorMessage || !details) {
    return (
      <div className="rounded-2xl border border-border bg-white px-4 py-10 text-center text-sm text-red-700 shadow-sm">
        {errorMessage ?? "محصول یافت نشد."}
      </div>
    );
  }

  const unitItem = details.Items.find((item) => item.title === "واحد کالا");
  const unit =
    typeof unitItem?.value === "string" && unitItem.value.trim() !== "—"
      ? unitItem.value.trim()
      : "عدد";

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.57fr)_minmax(12.8rem,0.68fr)]">
      <section className="overflow-hidden rounded-3xl border border-border bg-white p-4 shadow-sm sm:p-6">
        <div className="flex items-center gap-3">
          <h2 className="mb-5 text-base font-bold text-foreground sm:text-lg">
            اطلاعات محصول
          </h2>
          <CategoriesPeer
            MainCategory={details.MainCategory}
            Subcategory={details.Subcategory}
            SubCategoryType={details.SubCategoryType}
          />
        </div>
        <div className="flex items-center gap-3">
          <ImageContainer Files={details.Files} />
          <MainInfo
            productName={details.productName}
            productCode={details.productCode}
          />
        </div>

        <div className="grid w-full grid-cols-2 md:grid-cols-1">
          <div className="flex min-w-0 flex-col gap-4">
            <DetailsContainer
              Items={details.Items}
              Description={details.Description}
              Details={details.Details}
            />
          </div>
        </div>
      </section>

      <aside className="flex min-w-0 flex-col gap-4">
        <StockDetail productId={productId} />
        <Barcode
          productCode={details.productCode}
          barcodeFileId={details.barcodeFileId}
        />
      </aside>

      <div className="space-y-4 lg:col-span-2">
        <ReceiptHistory
          productId={productId}
          page={receiptPage}
          storagePage={storagePage}
        />
        <StoragePositions
          productId={productId}
          page={storagePage}
          receiptPage={receiptPage}
          unit={unit}
        />
      </div>
    </div>
  );
};

export default Product;
