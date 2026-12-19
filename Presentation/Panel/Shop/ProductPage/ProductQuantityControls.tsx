import type { GetProductOrderPanelServiceOutputDTO } from "@/Application/Products/DTOs/Output/GetProductOrderPanelServiceOutputDTO";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import DecreaseCartItemButton from "@/Presentation/Panel/Cart/DecreaseCartItemButton";
import IncreaseCartItemButton from "@/Presentation/Panel/Cart/IncreaseCartItemButton";
import DecreaseProductQuantityButton from "./DecreaseProductQuantityButton";
import IncreaseProductQuantityButton from "./IncreaseProductQuantityButton";

export type ProductQuantityControlsProps = {
  panel: GetProductOrderPanelServiceOutputDTO;
  className?: string;
};

const ProductQuantityControls = ({
  panel,
  className = "",
}: ProductQuantityControlsProps) => {
  const safeCount = panel.Quantity > 0 ? panel.Quantity : 1;

  return (
    <div
      dir="ltr"
      className={`inline-flex h-11 items-stretch rounded-2xl border border-border bg-white text-foreground ${className}`}
    >
      {panel.InCart && panel.CartItemId > 0 ? (
        <DecreaseCartItemButton
          cartItemId={panel.CartItemId}
          count={safeCount}
        />
      ) : (
        <DecreaseProductQuantityButton
          href={panel.DecreaseHref}
          disabled={panel.DecreaseDisabled}
        />
      )}

      <span className="flex min-w-11 items-center justify-center border-x border-border px-3 text-sm font-bold">
        {toPersianDigits(String(safeCount))}
      </span>

      {panel.InCart && panel.CartItemId > 0 ? (
        <IncreaseCartItemButton
          cartItemId={panel.CartItemId}
          productId={panel.ProductId}
          providerId={panel.SelectedProviderId}
          colorId={panel.SelectedColorId}
          sizeUnitId={panel.SelectedSizeUnitId}
          count={safeCount}
          increaseDisabled={panel.IncreaseDisabled}
        />
      ) : (
        <IncreaseProductQuantityButton
          href={panel.IncreaseHref}
          disabled={panel.IncreaseDisabled}
        />
      )}
    </div>
  );
};

export default ProductQuantityControls;
