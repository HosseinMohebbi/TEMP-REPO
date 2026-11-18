import { OrderStatus } from "@/Application/Domain/Enums/OrderStatus";

export interface UpdateOrderResponse {
  orderId: number;
  status: OrderStatus;
}