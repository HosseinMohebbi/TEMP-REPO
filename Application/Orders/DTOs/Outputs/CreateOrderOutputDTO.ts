import type { OrderStatus } from "@/Application/Domain/Enums/OrderStatus";

export interface CreateOrderOutputDTO {
  OrderId: number;
  Status: OrderStatus;
  TotalCost: number;
  WalletPaidAmount: number;
  BankPaidAmount: number;
  TotalServiceCost: number;
}
