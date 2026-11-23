"use client";

import { useCart } from "@/Presentation/Panel/useCart";
import EmptyCart from "@/Presentation/Panel/Cart/EmptyCart";
import FinancialSection from "@/Presentation/Panel/Cart/FinancialSection";
import SelectedItemsList from "@/Presentation/Panel/Cart/SelectedItemsList";

export default function CartPage() {
  const { cart, updateItemCount, removeFromCart, getCreateOrderPayload } =
    useCart();

  const items = cart.items;

  const orderTotal = items.reduce(
    (sum, item) => sum + item.singlePrice * item.count,
    0,
  );
  const walletTotal = items.reduce(
    (sum, item) => sum + item.walletAvailable * item.count,
    0,
  );
  const requesterTotal = items.reduce(
    (sum, item) => sum + item.userBill * item.count,
    0,
  );
  const serviceTotal = items.reduce(
    (sum, item) => sum + item.serviceGroupCost * item.count,
    0,
  );
  const payableTotal = orderTotal - walletTotal + serviceTotal;

  if (items.length === 0) {
    return <EmptyCart />;
  }

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(17.5rem,22rem)]">
      <SelectedItemsList
        items={items}
        onIncrease={updateItemCount}
        onDecrease={updateItemCount}
        onRemove={removeFromCart}
      />

      <FinancialSection
        className="lg:sticky lg:top-4"
        orderTotal={orderTotal}
        walletTotal={walletTotal}
        requesterTotal={requesterTotal}
        serviceTotal={serviceTotal}
        payableTotal={payableTotal}
        confirmDisabled={items.length === 0}
        onConfirm={() => {
          getCreateOrderPayload();
        }}
      />
    </div>
  );
}
