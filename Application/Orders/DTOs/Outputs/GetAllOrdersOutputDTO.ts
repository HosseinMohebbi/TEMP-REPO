import type { OrderStatus } from "@/Application/Domain/Enums/OrderStatus";

export type GetAllOrdersItemOutputDTO = {
  Id: number;
  CreatedAt: string;
  ItemCount: number;
  ProductCount: number;
  TotalCost: number;
  TotalServiceCost: number;
  WalletPaidAmount: number;
  BankPaidAmount: number;
  Status: OrderStatus;
  UserName: string;
  PeopleGroupId: number;
  PeopleGroupName: string;
  PostCode: string;
};

export type GetAllOrdersOutputDTO = {
  Items: GetAllOrdersItemOutputDTO[];
  Page: number;
  TotalPages: number;
  TotalCount: number;
  PageSize: number;
};
