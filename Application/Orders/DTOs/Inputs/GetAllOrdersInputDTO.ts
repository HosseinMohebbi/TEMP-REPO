import type { OrderStatus } from "@/Application/Domain/Enums/OrderStatus";

export interface GetAllOrdersInputDTO {
  Status?: OrderStatus;
  FromDate?: string;
  ToDate?: string;
  SearchQuery?: string;
  Page?: number;
  PageSize?: number;
}
