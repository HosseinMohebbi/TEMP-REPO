import { formatMoneyFa } from "@/Domain/Contents/ProductContent";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

type NamedItem = {
  id: number;
  name: string;
};

export type OrderDetailProps = {
  category?: string;
  subCategory?: string;
  productName: string;
  description?: string;
  unitLabel?: string;
  audienceType?: string;
  productUnit?: string;
  sizes?: NamedItem[];
  colors?: NamedItem[];
  brands?: NamedItem[];
  type?: string;
  model?: string;
  material?: string | null;
  serviceGroupCost?: number | null;
  className?: string;
};

function SpecRow({
  label,
  value,
  emphasize = false,
}: {
  label: string;
  value: string;
  emphasize?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-dashed border-border py-3 text-sm last:border-b-0">
      <span className="shrink-0 text-muted">{label}</span>
      <span
        className={`min-w-0 text-end ${
          emphasize ? "font-bold text-foreground" : "text-foreground"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

const OrderDetail = ({
  category,
  subCategory,
  productName,
  description,
  unitLabel = "تکی",
  audienceType,
  productUnit = "عدد",
  sizes = [],
  colors = [],
  brands = [],
  type,
  model,
  material,
  serviceGroupCost,
  className = "",
}: OrderDetailProps) => {
  const categoryBadge = [category, subCategory].filter(Boolean).join("، ");
  const sizesText =
    sizes.length > 0
      ? sizes.map((item) => toPersianDigits(item.name)).join("، ")
      : "—";
  const colorsText =
    colors.length > 0
      ? colors.map((item) => toPersianDigits(item.name)).join("، ")
      : "رنگ‌بندی متنوع";
  const brandsText =
    brands.length > 0
      ? brands.map((item) => toPersianDigits(item.name)).join("، ")
      : "—";

  return (
    <div className={`flex h-full flex-col ${className}`}>
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-lg bg-brand-soft px-2.5 py-1 text-xs font-bold text-brand">
          {unitLabel}
        </span>
        {categoryBadge ? (
          <span className="rounded-lg bg-sky-50 px-2.5 py-1 text-xs font-bold text-brand">
            {toPersianDigits(categoryBadge)}
          </span>
        ) : null}
      </div>

      <h1 className="mt-4 text-xl font-bold text-foreground sm:text-2xl">
        {toPersianDigits(productName)}
      </h1>

      {description ? (
        <p className="mt-2 text-sm leading-7 text-muted">
          {toPersianDigits(description)}
        </p>
      ) : null}

      <div className="mt-5 flex flex-1 flex-col justify-between">
        <SpecRow
          label="گروه استفاده‌کننده"
          value={audienceType ? toPersianDigits(audienceType) : "—"}
        />
        <SpecRow label="واحد کالا" value={toPersianDigits(productUnit)} />
        <SpecRow label="سایز" value={sizesText} />
        <SpecRow label="رنگ" value={colorsText} />
        <SpecRow label="برند" value={brandsText} />
        <SpecRow
          label="نوع"
          value={type?.trim() ? toPersianDigits(type) : "—"}
        />
        <SpecRow
          label="مدل"
          value={model?.trim() ? toPersianDigits(model) : "—"}
        />
        <SpecRow
          label="جنس"
          value={material?.trim() ? toPersianDigits(material) : "—"}
        />
        <SpecRow
          label="هزینه خدمات به‌ازای هر واحد"
          value={
            serviceGroupCost != null
              ? `${formatMoneyFa(serviceGroupCost)} تومان`
              : "—"
          }
          emphasize
        />
      </div>
    </div>
  );
};

export default OrderDetail;
