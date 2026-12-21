export type BaseInformationFieldId =
  | "product-colors"
  | "product-sizeunits"
  | "product-maincategories"
  | "product-subcategories"
  | "product-brands"
  | "product-materials"
  | "product-types";

export type BaseInformationFieldOption = {
  Id: BaseInformationFieldId;
  Label: string;
};

export const BaseInformationFields: BaseInformationFieldOption[] = [
  { Id: "product-maincategories", Label: "دسته‌های اصلی کالا" },
  { Id: "product-subcategories", Label: "زیردسته‌های کالا" },
  { Id: "product-types", Label: "انواع کالا" },
  { Id: "product-colors", Label: "رنگ‌های کالا" },
  { Id: "product-sizeunits", Label: "سایزهای کالا" },
  { Id: "product-brands", Label: "برندهای کالا" },
  { Id: "product-materials", Label: "مواد / جنس کالا" },
];

export const MainColorOptions: Array<{ Id: number; Label: string }> = [
  { Id: 1, Label: "رنگ اصلی ۱" },
  { Id: 2, Label: "رنگ اصلی ۲" },
  { Id: 3, Label: "رنگ اصلی ۳" },
  { Id: 4, Label: "رنگ اصلی ۴" },
  { Id: 5, Label: "رنگ اصلی ۵" },
  { Id: 6, Label: "رنگ اصلی ۶" },
  { Id: 7, Label: "رنگ اصلی ۷" },
  { Id: 8, Label: "رنگ اصلی ۸" },
];
