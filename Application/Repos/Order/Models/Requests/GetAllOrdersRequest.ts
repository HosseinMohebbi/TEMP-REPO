import { OrderStatus } from "@/Application/Domain/Enums/OrderStatus";

export interface GetAllOrdersRequest {
  status?: OrderStatus;
  fromDate?: string;
  toDate?: string;
  searchQuery?: string;
  page?: number;
  pageCount?: number;
}