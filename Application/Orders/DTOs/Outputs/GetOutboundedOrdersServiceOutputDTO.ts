import type { PricingPolicy } from "@/Application/Domain/Enums/PricingPolicy";
import type { StockOutboundStatus } from "@/Application/Domain/Enums/StockOutboundStatus";

export type GetOutboundedOrdersItemServiceOutputDTO = {
  Id: number;
  ProductId: number;
  ProductName: string;
  ProductCode: string | null;
  ProviderId: number;
  ProviderName: string;
  ColorId: number;
  ColorName: string;
  SizeUnitId: number;
  SizeName: string;
  Count: number;
  OurPrice: number | null;
  RealPrice: number | null;
  PricingPolicy: PricingPolicy;
};

export type GetOutboundedOrdersOrderServiceOutputDTO = {
  Id: number;
  UserFirstName: string;
  PeopleGroupId: number;
  PeopleGroupName: string;
  CreatedAt: string;
  Status: StockOutboundStatus;
  Items: GetOutboundedOrdersItemServiceOutputDTO[];
};

export type GetOutboundedOrdersServiceOutputDTO = {
  Orders: GetOutboundedOrdersOrderServiceOutputDTO[];
};
