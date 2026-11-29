import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import ProductListHeader from "@/Presentation/Panel/StockReceipt/Success/ProductListHeader";
import ProductListItem, {
  type ProductListItemProps,
} from "@/Presentation/Panel/StockReceipt/Success/ProductListItem";

type ProductListProps = {
  items: Omit<ProductListItemProps, "rowIndex">[];
};

const ProductList = ({ items }: ProductListProps) => {
  const totalCount = items.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <div className="min-w-max">
        <ProductListHeader />

        {items.length > 0 ? (
          <>
            {items.map((item, index) => (
              <ProductListItem
                key={`${item.productCode}-${item.storagePosition}-${index}`}
                rowIndex={index + 1}
                {...item}
              />
            ))}

            <div className="panel-table-header border-t border-border">
              <div className="panel-table-col w-16" />
              <div className="panel-table-col w-44 text-start">
                جمع کل اقلام دریافتی
              </div>
              <div className="panel-table-col w-28" />
              <div className="panel-table-col w-20">
                {toPersianDigits(totalCount)}
              </div>
              <div className="panel-table-col w-20" />
              <div className="panel-table-col w-36" />
              <div className="panel-table-col w-32" />
              <div className="panel-table-col w-28" />
            </div>
          </>
        ) : (
          <p className="px-4 py-8 text-center text-sm text-muted">
            قلمی برای این رسید یافت نشد.
          </p>
        )}
      </div>
    </div>
  );
};

export default ProductList;
