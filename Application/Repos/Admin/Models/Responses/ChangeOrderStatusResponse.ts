import { OrderStatus } from "@/Application/Domain/Enums/OrderStatus";

export interface ChangeOrderStatusResponse {
  orderId: number;
  status: OrderStatus;
}