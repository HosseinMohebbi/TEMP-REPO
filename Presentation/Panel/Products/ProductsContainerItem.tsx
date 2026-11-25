import Link from "next/link";
import type { ProductAudienceGroup } from "@/Application/Domain/Enums/ProductAudienceGroup";
import { ProductStatus } from "@/Application/Domain/Enums/ProductStatus";
import type { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";
import {
  getAudienceGroupLabel,
  getProductStatusLabel,
  getProductUnitLabel,
} from "@/Domain/Contents/ProductContent";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import ImageHandler from "@/Presentation/components/ImageHandler";

export type ProductsContainerItemProps = {
  id: number;
  productName: string;
  productCode: string | null;
  mainCategoryName: string | null;
  subCategoryName: string | null;
  audienceGroup: ProductAudienceGroup | null;
  productUnit: ProductUnit | null;
  brandName: string | null;
  type: string;
  status: ProductStatus | null;
  mainImageFileId: number | null;
};

const COL = "px-2 text-center whitespace-nowrap";
const FLEX_COL = `${COL} min-w-36 flex-1`;
const FIXED_COL = `${COL} shrink-0`;

function ProductThumbnail({
  imageFileId,
  name,
}: {
  imageFileId: number | null;
  name: string;
}) {
  if (!imageFileId) {
    return (
      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-surface text-xs text-muted">
        —
      </span>
    );
  }

  return (
    <ImageHandler
      fileId={imageFileId}
      alt={name}
      width={36}
      height={36}
      className="size-9 shrink-0 rounded-full object-cover"
    />
  );
}

const ProductsContainerItem = ({
  id,
  productName,
  productCode,
  mainCategoryName,
  subCategoryName,
  audienceGroup,
  productUnit,
  brandName,
  type,
  status,
  mainImageFileId,
}: ProductsContainerItemProps) => {
  return (
    <div className="flex w-full items-center border-b border-border bg-white py-3 text-sm text-foreground">
      <div className={`${FLEX_COL} min-w-52 !text-start`}>
        <Link
          href={`/panel/products/${id}`}
          className="flex w-full items-center justify-start gap-2.5 transition-colors hover:text-brand"
        >
          <ProductThumbnail imageFileId={mainImageFileId} name={productName} />
          <span className="min-w-0 flex-1 line-clamp-2 text-start underline-offset-2 hover:underline">
            {toPersianDigits(productName || "—")}
          </span>
        </Link>
      </div>
      <div className={`${FIXED_COL} w-32`}>
        {toPersianDigits(productCode || "—")}
      </div>
      <div className={FLEX_COL}>
        {toPersianDigits(mainCategoryName || "—")}
      </div>
      <div className={FLEX_COL}>
        {toPersianDigits(subCategoryName || "—")}
      </div>
      <div className={`${FLEX_COL} min-w-40`}>
        {getAudienceGroupLabel(audienceGroup)}
      </div>
      <div className={`${FIXED_COL} w-28`}>
        {getProductUnitLabel(productUnit)}
      </div>
      <div className={FLEX_COL}>{toPersianDigits(brandName || "—")}</div>
      <div className={FLEX_COL}>{toPersianDigits(type || "—")}</div>
      <div className={`${FIXED_COL} w-36`}>
        <span
          className={`inline-flex rounded-lg px-2.5 py-1 text-xs font-medium ${
            status === ProductStatus.PENDING
              ? "bg-amber-50 text-amber-800"
              : status === ProductStatus.APPROVED
                ? "bg-brand-soft text-brand"
                : status === ProductStatus.REJECTED
                  ? "bg-red-50 text-red-700"
                  : "bg-surface text-muted"
          }`}
        >
          {getProductStatusLabel(status)}
        </span>
      </div>
      <div className={`${FLEX_COL} min-w-40`}>
        <div className="inline-flex flex-col items-center justify-center gap-1">
          <button
            type="button"
            disabled
            className="cursor-not-allowed text-sm text-muted"
          >
            ویرایش
          </button>
          <button
            type="button"
            disabled
            className="cursor-not-allowed text-sm text-brand/60"
          >
            تعیین ارزش/بها
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductsContainerItem;
