import { OrderStatus } from "@/Application/Domain/Enums/OrderStatus";
import { PricingPolicy } from "@/Application/Domain/Enums/PricingPolicy";

export interface GetActiveOrdersForStockHolderResponseOrderItem {
  id: number;
  productId: number;
  productName: string;
  productCode: string | null;
  providerId: number;
  providerName: string;
  colorId?: number;
  colorName?: string | null;
  sizeUnitId?: number;
  sizeName?: string | null;
  count: number;
  ourPrice: number | null;
  realPrice: number | null;
  pricingPolicy: PricingPolicy;
}

export interface GetActiveOrdersForStockHolderResponseOrder {
  id: number;
  userFirstName: string;
  createdAt: string;
  status: OrderStatus;
  items: GetActiveOrdersForStockHolderResponseOrderItem[];
}

export interface GetActiveOrdersForStockHolderResponse {
  orders: GetActiveOrdersForStockHolderResponseOrder[];
}
