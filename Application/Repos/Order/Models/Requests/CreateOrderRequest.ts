/** Mirrors Beresan.API.Models.Order.Request.CreateOrderRequest */
export interface CreateOrderRequestItem {
  productId: number;
  providerId: number;
  count: number;
  colorId: number;
  sizeUnitId: number;
  needyPersonIds: number[];
}

export interface CreateOrderRequestAddress {
  receiverName: string;
  receiverPhoneNumber: string;
  cityId: number;
  provinceId: number;
  postalCode: string;
  address: string;
}

export interface CreateOrderRequest {
  acceptTerms: boolean;
  address: CreateOrderRequestAddress;
  items: CreateOrderRequestItem[];
}
