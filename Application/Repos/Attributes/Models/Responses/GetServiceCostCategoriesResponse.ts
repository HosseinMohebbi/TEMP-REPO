export interface GetServiceCostCategoriesResponseCostItem {
  id: number;
  cost: number;
}

export interface GetServiceCostCategoriesResponse {
  id: number;
  name: string;
  costs: GetServiceCostCategoriesResponseCostItem[];
}
