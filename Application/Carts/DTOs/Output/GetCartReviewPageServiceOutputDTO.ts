import type { GetCartBillServiceOutputDTO } from "@/Application/Carts/Services/GetCartBillService";
import type { CartItemDTO } from "@/Application/Carts/DTOs/CartItemDTO";

export type GetCartReviewPageItemServiceOutputDTO = {
  CartItemId: number;
  ProductId: number;
  ProviderId: number;
  ColorId: number;
  SizeUnitId: number;
  Count: number;
  ProductName: string;
  ProviderName: string;
  ColorName: string;
  SizeName: string;
};

export type GetCartReviewNeedyPeopleRowServiceOutputDTO = {
  RowKey: string;
  RowNumber: number;
  CartItemId: number;
  CartItemNeedyPersonId: number | null;
  NeedyPersonId: number | null;
  ProductName: string;
  DeliveryCount: number;
  ColorName: string;
  SizeName: string;
  FullName: string;
  NationalId: string;
  GenderName: string;
  PhoneNumber: string;
  ProvinceName: string;
  CityName: string;
};

export type GetCartReviewProvinceServiceOutputDTO = {
  Id: number;
  Name: string;
};

export type GetCartReviewPageServiceOutputDTO = {
  CartId: number;
  Items: GetCartReviewPageItemServiceOutputDTO[];
  NeedyPeopleRows: GetCartReviewNeedyPeopleRowServiceOutputDTO[];
  SubmitItems: CartItemDTO[];
  Bill: GetCartBillServiceOutputDTO | null;
  BillError: string | null;
  Provinces: GetCartReviewProvinceServiceOutputDTO[];
  ProvincesError: string | null;
};
