import type { PricingPolicy } from "@/Application/Domain/Enums/PricingPolicy";

export type GetAllInventoryItemOutputDTO = {
  Id: number;
  ProductId: number;
  ProductName: string;
  ProductCode: string;
  PictureFileId: number | null;
  StockId: number;
  StockName: string;
  CurrentCount: number;
  OrderableCount: number;
  UnitName: string;
  ProviderId: number;
  ProviderName: string;
  PricingPolicy: PricingPolicy;
  StoragePositions: {
    Id: number;
    Name: string;
  }[];
};

export type GetAllInventoryOutputDTO = {
  Items: GetAllInventoryItemOutputDTO[];
  Page: number;
  TotalPages: number;
  TotalCount: number;
  PageSize: number;
};
