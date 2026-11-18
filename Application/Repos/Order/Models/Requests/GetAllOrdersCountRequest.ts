import { OrderStatus } from "@/Application/Domain/Enums/OrderStatus";

export interface GetAllOrdersCountRequest {
  status?: OrderStatus;
}
