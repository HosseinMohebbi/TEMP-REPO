import ProductListHeader from "@/Presentation/Panel/StockOutboundManaging/OrderDetail/ProductListHeader";
import ProductListItem, {
  type ProductListItemProps,
} from "@/Presentation/Panel/StockOutboundManaging/OrderDetail/ProductListItem";

type ProductListProps = {
  items: ProductListItemProps[];
};

const ProductList = ({ items }: ProductListProps) => {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <div className="min-w-max">
        <ProductListHeader />
        {items.length > 0 ? (
          items.map((item, index) => (
            <ProductListItem
              key={`${item.productCode}-${item.providerName}-${index}`}
              {...item}
            />
          ))
        ) : (
          <p className="px-4 py-8 text-center text-sm text-muted">
            قلمی برای این سفارش یافت نشد.
          </p>
        )}
      </div>
    </div>
  );
};

export default ProductList;
