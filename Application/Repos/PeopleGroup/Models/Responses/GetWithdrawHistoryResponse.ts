export interface GetWithdrawHistoryOrderItem {
  id: number;
  depositId: number;
  providerId: number;
  price: number;
  paidFromWallet: number;
  productName: string;
}

export interface GetWithdrawHistoryOrder {
  orderId: number;
  peopleGroupId: number;
  peopleGroupName: string;
  createrUserId: number;
  createrUserFullName: string;
  items: GetWithdrawHistoryOrderItem[];
}

export interface GetWithdrawHistoryResponse {
  orders: GetWithdrawHistoryOrder[];
  pageNumber: number;
  pageSize: number;
  totalCount: number;
}
