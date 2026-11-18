import type { OrderStatus } from "@/Application/Domain/Enums/OrderStatus";

export interface GetAllOrdersInputDTO {
  Status?: OrderStatus;
  Page?: number;
  PageSize?: number;
}
