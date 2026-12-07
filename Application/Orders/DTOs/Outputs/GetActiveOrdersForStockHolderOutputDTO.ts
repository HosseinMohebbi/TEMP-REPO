import type { OrderStatus } from "@/Application/Domain/Enums/OrderStatus";
import type { PricingPolicy } from "@/Application/Domain/Enums/PricingPolicy";

export type GetActiveOrdersForStockHolderItemOutputDTO = {
  Id: number;
  ProductId: number;
  ProductName: string;
  ProductCode: string | null;
  ProviderId: number;
  ProviderName: string;
  ColorName: string | null;
  SizeName: string | null;
  Count: number;
  OurPrice: number | null;
  RealPrice: number | null;
  PricingPolicy: PricingPolicy;
};

export type GetActiveOrdersForStockHolderOrderOutputDTO = {
  Id: number;
  UserFirstName: string;
  CreatedAt: string;
  Status: OrderStatus;
  Items: GetActiveOrdersForStockHolderItemOutputDTO[];
};

export type GetActiveOrdersForStockHolderOutputDTO = {
  Orders: GetActiveOrdersForStockHolderOrderOutputDTO[];
};
