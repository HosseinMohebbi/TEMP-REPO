import type { PricingPolicy } from "@/Application/Domain/Enums/PricingPolicy";
import type { StockOutboundStatus } from "@/Application/Domain/Enums/StockOutboundStatus";

export interface GetOutboundedOrdersResponseOrderItem {
  id: number;
  productId: number;
  productName: string;
  productCode: string | null;
  providerId: number;
  providerName: string;
  colorId: number;
  colorName: string;
  sizeUnitId: number;
  sizeName: string;
  count: number;
  ourPrice: number | null;
  realPrice: number | null;
  pricingPolicy: PricingPolicy;
}

export interface GetOutboundedOrdersResponseOrder {
  id: number;
  userFirstName: string;
  peopleGroupId: number;
  peopleGroupName: string;
  createdAt: string;
  status: StockOutboundStatus;
  items: GetOutboundedOrdersResponseOrderItem[];
}

export interface GetOutboundedOrdersResponse {
  orders: GetOutboundedOrdersResponseOrder[];
}
