"use client";

import type { CreateOrderCartItem } from "@/Domain/CartContext";
import ClearCartButton from "@/Presentation/Panel/Cart/ClearCartButton";
import SingleProduct from "@/Presentation/Panel/Cart/SingleProduct";

export type CartItemDisplay = CreateOrderCartItem & {
  productName: string;
  imageFileId: number | null;
  providerName: string;
  colorName: string;
  sizeName: string;
  unitPrice: number;
  serviceCost: number;
  finalPrice: number;
  maxAvailable: number | null;
  increaseDisabled: boolean;
};

export type SelectedItemsListProps = {
  items: CartItemDisplay[];
  onIncrease: (item: CreateOrderCartItem) => void;
  onDecrease: (item: CreateOrderCartItem) => void;
  className?: string;
};

const SelectedItemsList = ({
  items,
  onIncrease,
  onDecrease,
  className = "",
}: SelectedItemsListProps) => {
  return (
    <section className={`min-w-0 space-y-4 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-bold text-foreground sm:text-lg">
          اقلام انتخاب شده
        </h2>
        <ClearCartButton />
      </div>

      <ul className="space-y-4">
        {items.map((item) => (
          <li
            key={`${item.productId}-${item.providerId}-${item.colorId}-${item.sizeUnitId}`}
          >
            <SingleProduct
              cartItemId={item.cartItemId}
              productId={item.productId}
              productName={item.productName}
              imageFileId={item.imageFileId}
              providerId={item.providerId}
              provider={item.providerName}
              count={item.count}
              colorId={item.colorId}
              colorName={item.colorName}
              sizeUnitId={item.sizeUnitId}
              sizeName={item.sizeName}
              unitPrice={item.unitPrice}
              serviceCost={item.serviceCost}
              finalPrice={item.finalPrice}
              maxAvailable={item.maxAvailable}
              increaseDisabled={item.increaseDisabled}
              onIncrease={() => onIncrease(item)}
              onDecrease={() => onDecrease(item)}
            />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default SelectedItemsList;
