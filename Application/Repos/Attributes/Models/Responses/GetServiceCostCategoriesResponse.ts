export interface GetServiceCostCategoriesResponseCostItem {
  id: number;
  cost: number;
  isActive: boolean;
}

export interface GetServiceCostCategoriesResponse {
  id: number;
  name: string;
  isActive: boolean;
  costs: GetServiceCostCategoriesResponseCostItem[];
}
