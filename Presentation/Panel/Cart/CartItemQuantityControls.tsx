import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import type { GetCartPageItemServiceOutputDTO } from "@/Application/Carts/DTOs/Output/GetCartPageServiceOutputDTO";
import DecreaseCartItemButton from "@/Presentation/Panel/Cart/DecreaseCartItemButton";
import IncreaseCartItemButton from "@/Presentation/Panel/Cart/IncreaseCartItemButton";

export type CartItemQuantityControlsProps = {
  item: GetCartPageItemServiceOutputDTO;
  className?: string;
};

const CartItemQuantityControls = ({
  item,
  className = "",
}: CartItemQuantityControlsProps) => {
  const safeCount =
    Number.isFinite(item.Count) && item.Count > 0 ? Math.floor(item.Count) : 1;

  return (
    <div
      dir="ltr"
      className={`inline-flex h-11 items-stretch rounded-2xl border border-border bg-white text-foreground ${className}`}
    >
      <DecreaseCartItemButton cartItemId={item.CartItemId} count={safeCount} />

      <span className="flex min-w-11 items-center justify-center border-x border-border px-3 text-sm font-bold">
        {toPersianDigits(String(safeCount))}
      </span>

      <IncreaseCartItemButton
        cartItemId={item.CartItemId}
        productId={item.ProductId}
        providerId={item.ProviderId}
        colorId={item.ColorId}
        sizeUnitId={item.SizeUnitId}
        count={safeCount}
        increaseDisabled={item.IncreaseDisabled}
      />
    </div>
  );
};

export default CartItemQuantityControls;
