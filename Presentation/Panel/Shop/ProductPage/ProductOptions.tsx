"use client";

import OptionChip from "./OptionChip";

export type ProductOptionItem = {
  id: number;
  name: string;
  count?: number;
};

export type ProductOptionsProps = {
  colors: ProductOptionItem[];
  sizes: ProductOptionItem[];
  selectedColorId: number;
  selectedSizeUnitId: number;
  onColorChange: (colorId: number) => void;
  onSizeChange: (sizeUnitId: number) => void;
  className?: string;
};

const ProductOptions = ({
  colors,
  sizes,
  selectedColorId,
  selectedSizeUnitId,
  onColorChange,
  onSizeChange,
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
                key={color.id}
                label={color.name}
                count={color.count}
                selected={selectedColorId === color.id}
                onClick={() => onColorChange(color.id)}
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
                key={size.id}
                label={size.name}
                count={size.count}
                selected={selectedSizeUnitId === size.id}
                onClick={() => onSizeChange(size.id)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductOptions;
