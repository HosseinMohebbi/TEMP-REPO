import { OrderStatus } from "@/Application/Domain/Enums/OrderStatus";

export interface CancelOrderResponse {
  orderId: number;
  status: OrderStatus;
}