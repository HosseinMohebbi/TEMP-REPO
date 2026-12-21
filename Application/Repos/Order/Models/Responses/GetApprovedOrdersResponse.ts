import { OrderStatus } from "@/Application/Domain/Enums/OrderStatus";

export interface GetApprovedOrdersResponseOrderItem {
  id: number;
  receiverName: string;
  receiverPhoneNumber: string;
  cityName: string;
  provinceName: string;
  address: string;
  status: OrderStatus;
}

export interface GetApprovedOrdersResponse {
  orders: GetApprovedOrdersResponseOrderItem[];
  page: number;
  pageCount: number;
  totalCount: number;
}
