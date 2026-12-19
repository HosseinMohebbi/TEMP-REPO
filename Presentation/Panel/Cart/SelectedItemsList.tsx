import type { GetCartPageItemServiceOutputDTO } from "@/Application/Carts/DTOs/Output/GetCartPageServiceOutputDTO";
import ClearCartButton from "@/Presentation/Panel/Cart/ClearCartButton";
import SingleProduct from "@/Presentation/Panel/Cart/SingleProduct";

export type SelectedItemsListProps = {
  items: GetCartPageItemServiceOutputDTO[];
  className?: string;
};

const SelectedItemsList = ({
  items,
  className = "",
}: SelectedItemsListProps) => {
  return (
    <section className={`min-w-0 space-y-4 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-bold text-foreground sm:text-lg">
          اقلام انتخاب شده
        </h2>
        <ClearCartButton disabled={items.length === 0} />
      </div>

      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item.CartItemId}>
            <SingleProduct item={item} />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default SelectedItemsList;
