import { ProductAudienceGroup } from "@/Application/Domain/Enums/ProductAudienceGroup";
import { ProductStatus } from "@/Application/Domain/Enums/ProductStatus";
import { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";

const AUDIENCE_GROUP_LABELS: Record<ProductAudienceGroup, string> = {
  [ProductAudienceGroup.GENERAL]: "عمومی",
  [ProductAudienceGroup.MEN]: "مردانه",
  [ProductAudienceGroup.WOMEN]: "زنانه",
  [ProductAudienceGroup.KIDSANDBABY]: "کودک و نوزاد",
  [ProductAudienceGroup.TEENAGERS]: "نوجوانان",
};

const PRODUCT_UNIT_LABELS: Record<ProductUnit, string> = {
  [ProductUnit.HALF_DOZEN]: "نیم‌دوجین",
  [ProductUnit.PACK]: "بسته",
  [ProductUnit.PAIR]: "جفت",
  [ProductUnit.CARTON]: "کارتن",
};

const PRODUCT_STATUS_LABELS: Record<ProductStatus, string> = {
  [ProductStatus.PENDING]: "در انتظار تایید مدیر",
  [ProductStatus.REJECTED]: "رد شده",
  [ProductStatus.NEED_EDIT]: "نیاز به اصلاح",
  [ProductStatus.SUSPENDED]: "معلق",
  [ProductStatus.APPROVED]: "منتشر شده",
};

export function getAudienceGroupLabel(
  value: ProductAudienceGroup | null | undefined,
): string {
  if (value == null) {
    return "—";
  }

  return AUDIENCE_GROUP_LABELS[value] ?? "—";
}

export function getProductUnitLabel(
  value: ProductUnit | null | undefined,
): string {
  if (value == null) {
    return "—";
  }

  return PRODUCT_UNIT_LABELS[value] ?? "—";
}

export function getProductStatusLabel(
  value: ProductStatus | null | undefined,
): string {
  if (value == null) {
    return "—";
  }

  return PRODUCT_STATUS_LABELS[value] ?? "—";
}
