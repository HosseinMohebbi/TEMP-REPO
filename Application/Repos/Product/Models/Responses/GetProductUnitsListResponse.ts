export interface GetProductUnitsListUnitResponse {
  id: number;
  name: string;
  count: number;
}

export interface GetProductUnitsListResponse {
  productId: number;
  unit: GetProductUnitsListUnitResponse;
}
