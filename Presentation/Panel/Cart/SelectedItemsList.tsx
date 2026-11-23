"use client";

import type { CartLineItem, CartLineKey } from "@/Domain/CartContext";
import SingleProduct from "@/Presentation/Panel/Cart/SingleProduct";

export type SelectedItemsListProps = {
  items: CartLineItem[];
  onIncrease: (key: CartLineKey, count: number) => void;
  onDecrease: (key: CartLineKey, count: number) => void;
  onRemove: (key: CartLineKey) => void;
  className?: string;
};

const SelectedItemsList = ({
  items,
  onIncrease,
  onDecrease,
  onRemove,
  className = "",
}: SelectedItemsListProps) => {
  return (
    <section className={`min-w-0 space-y-4 ${className}`}>
      <h2 className="text-base font-bold text-foreground sm:text-lg">
        اقلام انتخاب شده
      </h2>

      <ul className="space-y-4">
        {items.map((item) => {
          const key: CartLineKey = {
            productId: item.productId,
            providerId: item.providerId,
            colorId: item.colorId,
            sizeUnitId: item.sizeUnitId,
          };

          return (
            <li
              key={`${item.productId}-${item.providerId}-${item.colorId}-${item.sizeUnitId}`}
            >
              <SingleProduct
                name={item.name || `کالا #${item.productId}`}
                provider={
                  item.providerName || `تأمین‌کننده #${item.providerId}`
                }
                imageFileId={item.imageFileId}
                count={item.count}
                unitCount={item.unitCount}
                size={item.size}
                color={item.color}
                brand={item.brand}
                model={item.model}
                material={item.material}
                singlePrice={item.singlePrice}
                walletAvailable={item.walletAvailable}
                userBill={item.userBill}
                serviceGroupCost={item.serviceGroupCost}
                onIncrease={() => onIncrease(key, item.count + 1)}
                onDecrease={() => {
                  if (item.count <= 1) {
                    onRemove(key);
                    return;
                  }

                  onDecrease(key, item.count - 1);
                }}
              />
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default SelectedItemsList;
