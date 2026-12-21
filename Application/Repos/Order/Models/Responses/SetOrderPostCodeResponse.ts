import { OrderStatus } from "@/Application/Domain/Enums/OrderStatus";

export interface SetOrderPostCodeResponse {
  orderId: number;
  postCode: string;
  status: OrderStatus;
}
