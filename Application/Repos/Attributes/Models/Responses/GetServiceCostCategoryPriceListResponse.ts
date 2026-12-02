export interface GetServiceCostCategoryPriceListResponsePriceItem {
  id: number;
  cost: number;
  isActive?: boolean;
  IsActive?: boolean;
  createdAt: string;
}

export interface GetServiceCostCategoryPriceListResponse {
  serviceCostCategoryId: number;
  serviceCostCategoryName: string;
  prices: GetServiceCostCategoryPriceListResponsePriceItem[];
}
