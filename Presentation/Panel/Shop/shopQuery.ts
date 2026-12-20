export type ShopQuery = {
  search?: string;
  categoryId?: number | null;
  pageCount?: number;
  page?: number;
  availableOnly?: boolean;
};

export function buildShopHref(input: ShopQuery): string {
  const params = new URLSearchParams();
  const search = input.search?.trim() ?? "";

  if (search) {
    params.set("search", search);
  }
  if (input.categoryId != null) {
    params.set("categoryId", String(input.categoryId));
  }
  if (input.pageCount != null && input.pageCount !== 8) {
    params.set("pageCount", String(input.pageCount));
  }
  if (input.availableOnly) {
    params.set("available", "1");
  }
  if (input.page != null && input.page > 1) {
    params.set("page", String(input.page));
  }

  const qs = params.toString();
  return qs ? `/panel/shop?${qs}` : "/panel/shop";
}

export function isAvailableOnlyParam(value: string | undefined): boolean {
  return value === "1" || value === "true";
}
