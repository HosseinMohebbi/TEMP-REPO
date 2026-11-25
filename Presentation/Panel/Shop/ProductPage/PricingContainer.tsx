import type { CreateOrderCartItem } from "@/Domain/CartContext";
import { CartIcon } from "@/Presentation/Svgs/CartIcon";
import AddToCart from "./AddToCart";
import OrderPricingDetail, {
  type OrderPricingDetailProps,
} from "./OrderPricingDetail";

export type PricingContainerProps = {
  pricing: OrderPricingDetailProps;
  addToCartItem: CreateOrderCartItem;
  max: number;
  addToCartDisabled?: boolean;
  className?: string;
};

const PricingContainer = ({
  pricing,
  addToCartItem,
  max,
  addToCartDisabled = false,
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

      <OrderPricingDetail {...pricing} />

      <AddToCart
        className="mt-4"
        item={addToCartItem}
        max={max}
        disabled={addToCartDisabled}
      />
    </section>
  );
};

export default PricingContainer;
