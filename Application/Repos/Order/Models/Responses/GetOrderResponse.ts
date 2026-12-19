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
  serviceCostCategoryId: number | null;
  serviceCost: number;
}

export interface GetOrderResponseWalletPayment {
  providerId: number;
  providerName: string;
  amount: number;
}

export interface GetOrderResponseBankPayment {
  amount: number;
  transactionId: number | null;
}

export interface GetOrderResponse {
  id: number;
  productsCount: number;
  productQuantity: number;
  totalCost: number;
  totalServiceCost: number;
  walletPaidAmount: number;
  bankPaidAmount: number;
  status: OrderStatus;
  userId: number;
  userName: string;
  peopleGroupId: number;
  peopleGroupName: string;
  createdAt: string;
  items: GetOrderResponseOrderItem[];
  walletPayments: GetOrderResponseWalletPayment[];
  bankPayments: GetOrderResponseBankPayment[];
}
