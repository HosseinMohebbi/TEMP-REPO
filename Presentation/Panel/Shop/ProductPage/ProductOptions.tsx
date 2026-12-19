import type { GetProductOrderPanelOptionServiceOutputDTO } from "@/Application/Products/DTOs/Output/GetProductOrderPanelServiceOutputDTO";
import OptionChip from "./OptionChip";

export type ProductOptionsProps = {
  colors: GetProductOrderPanelOptionServiceOutputDTO[];
  sizes: GetProductOrderPanelOptionServiceOutputDTO[];
  className?: string;
};

const ProductOptions = ({
  colors,
  sizes,
  className = "",
}: ProductOptionsProps) => {
  return (
    <section
      className={`space-y-4 rounded-3xl border border-border bg-white p-4 shadow-sm sm:p-5 ${className}`}
    >
      <div className="space-y-2">
        <h3 className="text-sm font-bold text-foreground">رنگ</h3>
        {colors.length === 0 ? (
          <p className="text-sm text-muted">رنگی برای این کالا تعریف نشده است.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {colors.map((color) => (
              <OptionChip
                key={color.Id}
                label={color.Name}
                count={color.Count}
                selected={color.Selected}
                href={color.Href}
              />
            ))}
          </div>
        )}
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-bold text-foreground">سایز</h3>
        {sizes.length === 0 ? (
          <p className="text-sm text-muted">سایزی برای این کالا تعریف نشده است.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {sizes.map((size) => (
              <OptionChip
                key={size.Id}
                label={size.Name}
                count={size.Count}
                selected={size.Selected}
                href={size.Href}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductOptions;
