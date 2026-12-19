import { Suspense } from "react";
import CartPage from "@/Presentation/Panel/Cart/CartPage";

const CartFallback = () => (
  <div className="rounded-2xl border border-border bg-white px-4 py-10 text-center text-sm text-muted shadow-sm">
    در حال بارگذاری سبد خرید...
  </div>
);

export default function PanelCartPage() {
  return (
    <Suspense fallback={<CartFallback />}>
      <CartPage />
    </Suspense>
  );
}
