import type { OrderStatus } from "@/Application/Domain/Enums/OrderStatus";

export type SetOrderPostCodeOutputDTO = {
  OrderId: number;
  PostCode: string;
  Status: OrderStatus;
};
