import type { CartContextPayload } from "@/Domain/CartContext";

export interface CreateOrderAddressInputDTO {
  ReceiverName: string;
  ReceiverPhoneNumber: string;
  CityId: number;
  ProvinceId: number;
  PostalCode: string;
  Address: string;
}

export interface CreateOrderInputDTO {
  Cart: CartContextPayload;
  AcceptTerms: boolean;
  Address: CreateOrderAddressInputDTO;
}
