import { ProductAudienceGroup } from "@/Application/Domain/Enums/ProductAudienceGroup";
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
