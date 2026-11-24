"use client";

import { useCart } from "@/Presentation/Panel/useCart";
import EmptyCart from "@/Presentation/Panel/Cart/EmptyCart";
import FinancialSection from "@/Presentation/Panel/Cart/FinancialSection";
import SelectedItemsList from "@/Presentation/Panel/Cart/SelectedItemsList";

export default function CartPage() {
  const { cart, updateItemCount, removeFromCart, getCreateOrderPayload } =
    useCart();

  const items = cart.items;

  if (items.length === 0) {
    return <EmptyCart />;
  }

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(17.5rem,22rem)]">
      <SelectedItemsList
        items={items}
        providers={cart.providers}
        onIncrease={updateItemCount}
        onDecrease={updateItemCount}
        onRemove={removeFromCart}
      />

      <FinancialSection
        className="lg:sticky lg:top-4"
        orderTotal={0}
        walletTotal={0}
        requesterTotal={0}
        serviceTotal={0}
        payableTotal={0}
        confirmDisabled={items.length === 0}
        onConfirm={() => {
          getCreateOrderPayload();
        }}
      />
    </div>
  );
}
