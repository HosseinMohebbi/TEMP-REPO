export interface GetServiceCostCategoriesResponseCostItem {
  id: number;
  cost: number;
  isActive?: boolean;
  IsActive?: boolean;
}

export interface GetServiceCostCategoriesResponse {
  id: number;
  name: string;
  isActive?: boolean;
  IsActive?: boolean;
  costs: GetServiceCostCategoriesResponseCostItem[];
}
