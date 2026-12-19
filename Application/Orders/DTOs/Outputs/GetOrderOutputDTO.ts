import type { OrderStatus } from "@/Application/Domain/Enums/OrderStatus";

export type GetOrderItemOutputDTO = {
  Id: number;
  ProductId: number;
  ProductName: string;
  ProductCode: string | null;
  ProviderId: number;
  ProviderName: string;
  ColorId: number;
  ColorName: string;
  SizeUnitId: number;
  SizeName: string;
  Count: number;
  OurPrice: number | null;
  RealPrice: number | null;
  ServiceCostCategoryId: number | null;
  ServiceCost: number;
};

export type GetOrderWalletPaymentOutputDTO = {
  ProviderId: number;
  ProviderName: string;
  Amount: number;
};

export type GetOrderBankPaymentOutputDTO = {
  Amount: number;
  TransactionId: number | null;
};

export type GetOrderOutputDTO = {
  Id: number;
  ProductsCount: number;
  ProductQuantity: number;
  TotalCost: number;
  TotalServiceCost: number;
  WalletPaidAmount: number;
  BankPaidAmount: number;
  Status: OrderStatus;
  UserId: number;
  UserName: string;
  PeopleGroupId: number;
  PeopleGroupName: string;
  CreatedAt: string;
  Items: GetOrderItemOutputDTO[];
  WalletPayments: GetOrderWalletPaymentOutputDTO[];
  BankPayments: GetOrderBankPaymentOutputDTO[];
};
