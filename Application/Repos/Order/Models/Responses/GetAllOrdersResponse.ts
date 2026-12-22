import { OrderStatus } from "@/Application/Domain/Enums/OrderStatus";

export interface GetAllOrdersResponseOrderItem {
  id: number;
  createdAt: string;
  itemCount: number;
  productCount: number;
  totalCost: number;
  totalServiceCost: number;
  walletPaidAmount: number;
  bankPaidAmount: number;
  status: OrderStatus;
  userName: string;
  peopleGroupId: number;
  peopleGroupName: string;
  postCode: string;
}

export interface GetAllOrdersResponse {
  orders: GetAllOrdersResponseOrderItem[];
  page: number;
  pageCount: number;
  totalCount: number;
}
