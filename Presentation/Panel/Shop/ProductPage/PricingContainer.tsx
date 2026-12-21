import type { GetProductOrderPanelServiceOutputDTO } from "@/Application/Products/DTOs/Output/GetProductOrderPanelServiceOutputDTO";
import { CartIcon } from "@/Presentation/Svgs/CartIcon";
import AddToCart from "./AddToCart";
import OrderPricingDetail from "./OrderPricingDetail";
import ProductPageHeader from "./ProductPageHeader";
import ProductQuantityControls from "./ProductQuantityControls";

export type PricingContainerProps = {
  panel: GetProductOrderPanelServiceOutputDTO;
  className?: string;
};

const PricingContainer = ({
  panel,
  className = "",
}: PricingContainerProps) => {
  return (
    <section
      className={`rounded-3xl border border-border bg-white p-4 shadow-sm sm:p-5 ${className}`}
    >
      <div className="mb-4 flex items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
          <CartIcon className="size-5" />
        </span>
        <h2 className="text-base font-bold text-foreground sm:text-lg">
          ثبت درخواست نهایی
        </h2>
      </div>

      <OrderPricingDetail
        provider={{
          id: panel.SelectedProviderId,
          name: panel.SelectedProviderName,
        }}
        colorName={panel.SelectedColorName}
        sizeName={panel.SelectedSizeName}
        quantity={panel.Quantity}
        maxAvailable={panel.MaxAvailable}
        productPrice={panel.ProductPrice}
        groupWalletBalance={panel.GroupWalletBalance}
        applicantPayable={panel.ApplicantPayable}
        serviceGroupCost={panel.ServiceGroupCost}
      />

      <div className="mt-4 flex justify-center">
        <ProductQuantityControls panel={panel} />
      </div>

      <AddToCart className="mt-4" panel={panel} />
      <div className="mt-3">
        <ProductPageHeader />
      </div>
    </section>
  );
};

export default PricingContainer;
