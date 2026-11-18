import { ProductAudienceGroup } from "@/Application/Domain/Enums/ProductAudienceGroup";
import { ProductStatus } from "@/Application/Domain/Enums/ProductStatus";
import { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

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

export function getProductUnitBadgeLabel(
  value: ProductUnit | null | undefined,
): string {
  if (value == null) {
    return "تکی";
  }

  switch (value) {
    case ProductUnit.PACK:
      return "بسته";
    case ProductUnit.PAIR:
      return "جفت";
    case ProductUnit.CARTON:
      return "کارتن";
    case ProductUnit.HALF_DOZEN:
      return "نیم‌دوجین";
    default:
      return "تکی";
  }
}

export function formatMoneyFa(value: number): string {
  return toPersianDigits(Math.round(value).toLocaleString("en-US"));
}

export function getDiscountPercent(
  realPrice: number | null | undefined,
  ourPrice: number | null | undefined,
): number | null {
  if (
    realPrice == null ||
    ourPrice == null ||
    !Number.isFinite(realPrice) ||
    !Number.isFinite(ourPrice) ||
    realPrice <= 0 ||
    ourPrice < 0 ||
    ourPrice >= realPrice
  ) {
    return null;
  }

  return Math.round(((realPrice - ourPrice) / realPrice) * 100);
}

export function getProductStatusLabel(
  value: ProductStatus | null | undefined,
): string {
  if (value == null) {
    return "—";
  }

  return PRODUCT_STATUS_LABELS[value] ?? "—";
}
