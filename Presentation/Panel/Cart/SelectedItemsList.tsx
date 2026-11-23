"use client";

import type { CartLineItem } from "@/Domain/CartContext";
import SingleProduct from "@/Presentation/Panel/Cart/SingleProduct";

export type SelectedItemsListProps = {
  items: CartLineItem[];
  onIncrease: (productId: number, providerId: number, count: number) => void;
  onDecrease: (productId: number, providerId: number, count: number) => void;
  onRemove: (productId: number, providerId: number) => void;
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
        {items.map((item) => (
          <li key={`${item.productId}-${item.providerId}`}>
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
              onIncrease={() =>
                onIncrease(item.productId, item.providerId, item.count + 1)
              }
              onDecrease={() => {
                if (item.count <= 1) {
                  onRemove(item.productId, item.providerId);
                  return;
                }

                onDecrease(item.productId, item.providerId, item.count - 1);
              }}
            />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default SelectedItemsList;
