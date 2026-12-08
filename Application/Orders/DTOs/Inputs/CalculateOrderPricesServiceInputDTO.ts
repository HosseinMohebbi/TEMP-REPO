export interface CalculateOrderPricesServiceInputItemDTO {
  ProductId: number;
  ProviderId: number;
  Count: number;
  ColorId: number;
  SizeUnitId: number;
}

export interface CalculateOrderPricesServiceInputDTO {
  Items: CalculateOrderPricesServiceInputItemDTO[];
}
