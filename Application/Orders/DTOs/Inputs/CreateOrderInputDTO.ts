import type { CartItemDTO } from "@/Application/Carts/DTOs/CartItemDTO";

export interface CreateOrderAddressInputDTO {
  ReceiverName: string;
  ReceiverPhoneNumber: string;
  CityId: number;
  ProvinceId: number;
  PostalCode: string;
  Address: string;
}

export interface CreateOrderInputDTO {
  Cart: {
    items: CartItemDTO[];
  };
  AcceptTerms: boolean;
  Address: CreateOrderAddressInputDTO;
}
