import ProductList from "@/Presentation/Panel/StockOutboundManaging/OrderDetail/ProductList";
import type { ProductListItemProps } from "@/Presentation/Panel/StockOutboundManaging/OrderDetail/ProductListItem";

type ProductsContainerProps = {
  items: ProductListItemProps[];
};

const ProductsContainer = ({ items }: ProductsContainerProps) => {
  return (
    <div className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
      <h2 className="mb-4 text-base font-bold text-foreground sm:text-lg">
        اقلام و منابع تأمین
      </h2>

      <ProductList items={items} />
    </div>
  );
};

export default ProductsContainer;
