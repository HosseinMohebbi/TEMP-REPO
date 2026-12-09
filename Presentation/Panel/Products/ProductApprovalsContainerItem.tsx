import type { ProductAudienceGroup } from "@/Application/Domain/Enums/ProductAudienceGroup";
import type { ProductStatus } from "@/Application/Domain/Enums/ProductStatus";
import type { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";
import {
  getAudienceGroupLabel,
  getProductStatusLabel,
  getProductUnitLabel,
} from "@/Domain/Contents/ProductContent";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import ImageHandler from "@/Presentation/components/ImageHandler";

export type ProductApprovalsContainerItemProps = {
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
  hasPrice: boolean;
  onApprove: () => void;
  onSetPrice: () => void;
};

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

const ProductApprovalsContainerItem = ({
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
  hasPrice,
  onApprove,
  onSetPrice,
}: ProductApprovalsContainerItemProps) => {
  return (
    <div className="grid w-full grid-cols-[minmax(0,1.8fr)_minmax(0,0.85fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,0.7fr)_minmax(0,0.95fr)_minmax(0,0.9fr)_minmax(0,1fr)_minmax(0,1.4fr)] items-center border-b border-border bg-white py-3 text-sm text-foreground">
      <div className="min-w-0 break-words px-2 text-start">
        <div className="flex w-full items-center justify-start gap-2.5">
          <ProductThumbnail imageFileId={mainImageFileId} name={productName} />
          <span className="min-w-0 flex-1 line-clamp-2 text-start">
            {toPersianDigits(productName || "—")}
          </span>
        </div>
      </div>
      <div className="min-w-0 break-words px-2 text-center">
        {toPersianDigits(productCode || "—")}
      </div>
      <div className="min-w-0 break-words px-2 text-center">
        {toPersianDigits(mainCategoryName || "—")}
      </div>
      <div className="min-w-0 break-words px-2 text-center">
        {toPersianDigits(subCategoryName || "—")}
      </div>
      <div className="min-w-0 break-words px-2 text-center">
        {getAudienceGroupLabel(audienceGroup)}
      </div>
      <div className="min-w-0 break-words px-2 text-center">
        {getProductUnitLabel(productUnit)}
      </div>
      <div className="min-w-0 break-words px-2 text-center">
        {toPersianDigits(brandName || "—")}
      </div>
      <div className="min-w-0 break-words px-2 text-center">
        {toPersianDigits(type || "—")}
      </div>
      <div className="min-w-0 px-2 text-center">
        <span className="inline-flex rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800">
          {getProductStatusLabel(status)}
        </span>
      </div>
      <div className="min-w-0 px-2 text-center">
        <div className="inline-flex flex-col items-center justify-center gap-1.5">
          <button
            type="button"
            onClick={onApprove}
            className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-brand px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-brand-dark"
          >
            تأیید و انتشار
          </button>
          <button
            type="button"
            disabled
            className="cursor-not-allowed text-sm text-sky-700/50"
          >
            مشاهده جزئیات
          </button>
          <button
            type="button"
            onClick={onSetPrice}
            className="cursor-pointer text-sm text-emerald-700 transition-colors hover:text-emerald-900"
          >
            {hasPrice ? "اصلاح ارزش" : "تعیین ارزش/بها"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductApprovalsContainerItem;
