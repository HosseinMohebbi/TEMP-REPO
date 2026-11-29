import ProductList from "@/Presentation/Panel/StockReceipt/Success/ProductList";
import type { ProductListItemProps } from "@/Presentation/Panel/StockReceipt/Success/ProductListItem";
import ReceiptDetail, {
  type ReceiptDetailProps,
} from "@/Presentation/Panel/StockReceipt/Success/ReceiptDetail";

type ProductsContainerProps = {
  items: Omit<ProductListItemProps, "rowIndex">[];
  receipt: ReceiptDetailProps;
};

const ProductsContainer = ({ items, receipt }: ProductsContainerProps) => {
  return (
    <div className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
      <h2 className="mb-4 text-base font-bold text-brand sm:text-lg">
        خلاصه رسید
      </h2>
      <ReceiptDetail {...receipt} />
      <div className="mt-4">
        <ProductList items={items} />
      </div>
    </div>
  );
};

export default ProductsContainer;
