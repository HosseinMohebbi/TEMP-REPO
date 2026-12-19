import { OrderStatus } from "@/Application/Domain/Enums/OrderStatus";

export interface CreateOrderResponse {
  orderId: number;
  status: OrderStatus;
  totalCost: number;
  walletPaidAmount: number;
  bankPaidAmount: number;
  totalServiceCost: number;
}
