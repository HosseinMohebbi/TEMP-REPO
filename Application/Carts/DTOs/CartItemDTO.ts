export type CartItemDTO = {
  cartItemId?: number;
  productId: number;
  providerId: number;
  count: number;
  colorId: number;
  sizeUnitId: number;
  needyPersonIds?: number[];
};
