import { OrderStatus } from "@/Application/Domain/Enums/OrderStatus";

export interface GetAllOrdersRequest {
  status?: OrderStatus;
  page?: number;
  pageCount?: number;
}