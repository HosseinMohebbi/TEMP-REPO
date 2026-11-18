import type { OrderStatus } from "@/Application/Domain/Enums/OrderStatus";

export type GetAllOrdersItemOutputDTO = {
  Id: number;
  CreatedAt: string;
  ItemCount: number;
  ProductCount: number;
  TotalCost: number;
  Status: OrderStatus;
  UserName: string;
};

export type GetAllOrdersOutputDTO = {
  Items: GetAllOrdersItemOutputDTO[];
  Page: number;
  TotalPages: number;
  TotalCount: number;
  PageSize: number;
};
