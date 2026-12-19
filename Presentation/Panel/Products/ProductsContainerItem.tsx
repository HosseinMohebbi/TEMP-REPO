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
import EditButtonForTable from "@/Presentation/Panel/ui/EditButtonForTable";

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
  onEdit: () => void;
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

function statusBadgeClass(status: ProductStatus | null): string {
  if (status === ProductStatus.PENDING) {
    return "bg-amber-50 text-amber-800";
  }
  if (status === ProductStatus.APPROVED) {
    return "bg-brand-soft text-brand";
  }
  if (status === ProductStatus.REJECTED) {
    return "bg-red-50 text-red-700";
  }
  return "bg-surface text-muted";
}

function ProductField({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 text-start">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-0.5 break-words text-foreground">{value}</dd>
    </div>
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
  onEdit,
}: ProductsContainerItemProps) => {
  const statusLabel = getProductStatusLabel(status);

  return (
    <>
    <article className="space-y-3 border-b border-border p-3 last:border-b-0 lg:hidden">
      <div className="flex items-start justify-between gap-3">
        <Link
          href={`/panel/products/${id}`}
          className="flex min-w-0 flex-1 items-center gap-2.5 text-start transition-colors hover:text-brand"
        >
          <ProductThumbnail imageFileId={mainImageFileId} name={productName} />
          <span className="min-w-0 flex-1 font-medium break-words underline-offset-2 hover:underline">
            {toPersianDigits(productName || "—")}
          </span>
        </Link>
        <span
          className={`inline-flex shrink-0 rounded-lg px-2.5 py-1 text-xs font-medium ${statusBadgeClass(status)}`}
        >
          {statusLabel}
        </span>
      </div>
      <dl className="grid grid-cols-2 gap-3 text-sm">
        <ProductField label="کد کالا" value={toPersianDigits(productCode || "—")} />
        <ProductField
          label="دسته اصلی"
          value={toPersianDigits(mainCategoryName || "—")}
        />
        <ProductField
          label="زیرگروه"
          value={toPersianDigits(subCategoryName || "—")}
        />
        <ProductField
          label="گروه استفاده کننده"
          value={getAudienceGroupLabel(audienceGroup)}
        />
        <ProductField label="واحد" value={getProductUnitLabel(productUnit)} />
        <ProductField label="برند" value={toPersianDigits(brandName || "—")} />
        <ProductField label="مدل" value={toPersianDigits(type || "—")} />
      </dl>
      <div className="flex flex-wrap items-center gap-2">
        <EditButtonForTable onClick={onEdit} />
        <button
          type="button"
          disabled
          className="cursor-not-allowed text-sm text-brand/60"
        >
          تعیین ارزش/بها
        </button>
      </div>
    </article>
    <div className="hidden w-full grid-cols-[minmax(0,1.8fr)_minmax(0,0.85fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,0.7fr)_minmax(0,0.95fr)_minmax(0,0.9fr)_minmax(0,1fr)_minmax(0,1.15fr)] items-center border-b border-border bg-white py-2 text-xs text-foreground lg:grid">
      <div className="min-w-0 break-words px-2 text-start">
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
      <div className="min-w-0 break-words px-2 text-center">
        <span
          className={`inline-flex rounded-lg px-2.5 py-1 text-xs font-medium ${statusBadgeClass(status)}`}
        >
          {statusLabel}
        </span>
      </div>
      <div className="min-w-0 break-words px-2 text-center">
        <div className="inline-flex flex-col items-center justify-center gap-1">
          <EditButtonForTable onClick={onEdit} />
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
    </>
  );
};

export default ProductsContainerItem;
