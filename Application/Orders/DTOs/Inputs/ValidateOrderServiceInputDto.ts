export interface ValidateOrderServiceInputDTO {
  Items: OrderItem[];
}
interface OrderItem {
  ProductId: number;
  ProviderId: number;
  Count: number;
  ColorId: number;
  SizeUnitId: number;
  NeedyPersonIds?: number[];
}
