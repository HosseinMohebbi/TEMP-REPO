"use client";

import { useCart } from "@/Presentation/Panel/useCart";
import SelectedItemsList from "@/Presentation/Panel/Cart/SelectedItemsList";

export type ProductsContainerProps = {
  className?: string;
};

const ProductsContainer = ({ className = "" }: ProductsContainerProps) => {
  const { cart, updateItemCount, removeFromCart } = useCart();

  return (
    <SelectedItemsList
      className={className}
      items={cart.items}
      providers={cart.providers}
      onIncrease={updateItemCount}
      onDecrease={updateItemCount}
      onRemove={removeFromCart}
    />
  );
};

export default ProductsContainer;
