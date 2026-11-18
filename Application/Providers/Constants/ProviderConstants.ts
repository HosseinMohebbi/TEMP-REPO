export const PricingPolicy = {
  Free: 1,
  Discount: 2,
} as const;

export const UnlimitedMaxOrdersCount = 2147483647;

export const ProviderTypeLabels: Record<number, string> = {
  1: "موسسه خیریه",
  2: "شرکت / تولیدکننده",
  3: "خیر فردی",
  4: "نهاد حمایتی",
  5: "خود برسان / آبیار",
};

export const ProviderTypeApiNameLabels: Record<string, string> = {
  CHARITY: "موسسه خیریه",
  COMPANY: "شرکت / تولیدکننده",
  PERSONAL: "خیر فردی",
  FOUNDATION: "نهاد حمایتی",
  BERESAN: "خود برسان / آبیار",
};
