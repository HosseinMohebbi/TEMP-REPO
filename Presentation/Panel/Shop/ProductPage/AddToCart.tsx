import Link from "next/link";
import type { GetProductOrderPanelServiceOutputDTO } from "@/Application/Products/DTOs/Output/GetProductOrderPanelServiceOutputDTO";
import { CartIcon } from "@/Presentation/Svgs/CartIcon";
import AddToCartButton from "./AddToCartButton";

export type AddToCartProps = {
  panel: GetProductOrderPanelServiceOutputDTO;
  className?: string;
};

const actionButtonClassName =
  "inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-brand px-5 text-sm font-bold text-white transition-colors hover:bg-brand-dark";

const AddToCart = ({ panel, className = "" }: AddToCartProps) => {
  return (
    <div className={`flex w-full flex-col gap-3 ${className}`}>
      {panel.InCart ? (
        <Link href="/panel/cart" className={actionButtonClassName}>
          <CartIcon className="size-5 text-white" />
          <span>رفتن به سبد خرید</span>
        </Link>
      ) : (
        <AddToCartButton
          productId={panel.ProductId}
          providerId={panel.SelectedProviderId}
          colorId={panel.SelectedColorId}
          sizeUnitId={panel.SelectedSizeUnitId}
          count={panel.Quantity}
          disabled={!panel.CanAddToCart}
        />
      )}
    </div>
  );
};

export default AddToCart;
