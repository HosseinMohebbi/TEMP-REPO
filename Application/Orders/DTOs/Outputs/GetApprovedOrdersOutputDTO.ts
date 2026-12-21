import type { OrderStatus } from "@/Application/Domain/Enums/OrderStatus";

export type GetApprovedOrdersItemOutputDTO = {
  Id: number;
  ReceiverName: string;
  ReceiverPhoneNumber: string;
  CityName: string;
  ProvinceName: string;
  Address: string;
  Status: OrderStatus;
};

export type GetApprovedOrdersOutputDTO = {
  Items: GetApprovedOrdersItemOutputDTO[];
  Page: number;
  TotalPages: number;
  TotalCount: number;
  PageSize: number;
};
