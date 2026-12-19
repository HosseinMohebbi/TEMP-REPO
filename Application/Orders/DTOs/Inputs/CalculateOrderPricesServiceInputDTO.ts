export interface CalculateOrderPricesServiceInputItemDTO {
  ProductId: number;
  ProviderId: number;
  Count: number;
  ColorId: number;
  SizeUnitId: number;
  NeedyPersonIds?: number[];
}

export interface CalculateOrderPricesServiceInputDTO {
  Items: CalculateOrderPricesServiceInputItemDTO[];
}
