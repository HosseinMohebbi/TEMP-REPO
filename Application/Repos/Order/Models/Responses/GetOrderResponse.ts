import { OrderStatus } from "@/Application/Domain/Enums/OrderStatus";

export interface GetOrderResponse {
  id: number;
  productsCount: number;
  productQuantity: number;
  totalCost: number;
  status: OrderStatus;
  userId: number;
  userName: string;
  createdAt: string;
}
