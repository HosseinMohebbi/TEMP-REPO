import { OrderStatus } from "@/Application/Domain/Enums/OrderStatus";

export interface SetOrderPaidResponse {
  orderId: number;
  status: OrderStatus;
}