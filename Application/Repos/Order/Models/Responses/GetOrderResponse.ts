import { OrderStatus } from "@/Application/Domain/Enums/OrderStatus";

export interface GetOrderResponseOrderItem {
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
}

export interface GetOrderResponse {
  id: number;
  productsCount: number;
  productQuantity: number;
  totalCost: number;
  status: OrderStatus;
  userId: number;
  userName: string;
  peopleGroupId: number;
  peopleGroupName: string;
  createdAt: string;
  items: GetOrderResponseOrderItem[];
}
