export interface GetServiceCostCategoryPriceListItem {
  id: number;
  cost: number;
  isActive: boolean;
  createdAt: string;
}

export interface GetServiceCostCategoryPriceListResponse {
  serviceCostCategoryId: number;
  serviceCostCategoryName: string;
  prices: GetServiceCostCategoryPriceListItem[];
}
