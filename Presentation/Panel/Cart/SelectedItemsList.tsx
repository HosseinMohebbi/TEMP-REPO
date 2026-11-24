"use client";

import type {
  CartLineKey,
  CartProviderEntry,
  CreateOrderCartItem,
} from "@/Domain/CartContext";
import SingleProduct from "@/Presentation/Panel/Cart/SingleProduct";

export type SelectedItemsListProps = {
  items: CreateOrderCartItem[];
  providers: CartProviderEntry[];
  onIncrease: (key: CartLineKey, count: number) => void;
  onDecrease: (key: CartLineKey, count: number) => void;
  onRemove: (key: CartLineKey) => void;
  className?: string;
};

/** providers[] order matches first-seen providerId order in items. */
function buildProviderLookup(
  items: CreateOrderCartItem[],
  providers: CartProviderEntry[],
): Map<number, CartProviderEntry> {
  const lookup = new Map<number, CartProviderEntry>();
  const seen = new Set<number>();
  let index = 0;

  for (const item of items) {
    if (seen.has(item.providerId)) {
      continue;
    }
    seen.add(item.providerId);
    const entry = providers[index];
    if (entry) {
      lookup.set(item.providerId, entry);
    }
    index += 1;
  }

  return lookup;
}

const SelectedItemsList = ({
  items,
  providers,
  onIncrease,
  onDecrease,
  onRemove,
  className = "",
}: SelectedItemsListProps) => {
  const providerLookup = buildProviderLookup(items, providers);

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
          const providerMeta = providerLookup.get(item.providerId);

          return (
            <li
              key={`${item.productId}-${item.providerId}-${item.colorId}-${item.sizeUnitId}`}
            >
              <SingleProduct
                productId={item.productId}
                providerId={item.providerId}
                provider={
                  providerMeta?.provider || `تأمین‌کننده #${item.providerId}`
                }
                maxCount={providerMeta?.maxCount}
                count={item.count}
                colorId={item.colorId}
                sizeUnitId={item.sizeUnitId}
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
