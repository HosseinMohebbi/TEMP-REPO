import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetOrderInputDTO } from "../DTOs/Inputs/GetOrderInputDTO";
import type { GetOrderOutputDTO } from "../DTOs/Outputs/GetOrderOutputDTO";
import type { IGetOrderService } from "../Interfaces/IGetOrderService";

export class GetOrderService implements IGetOrderService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetById = async (input: GetOrderInputDTO): Promise<GetOrderOutputDTO> => {
    if (!Number.isFinite(input.OrderId) || input.OrderId <= 0) {
      throw new Error("شناسه سفارش نامعتبر است.");
    }

    const response = await this.repo.Order.Get(input.OrderId);

    return {
      Id: response.id,
      ProductsCount: response.productsCount,
      ProductQuantity: response.productQuantity,
      TotalCost: response.totalCost,
      TotalServiceCost: response.totalServiceCost,
      WalletPaidAmount: response.walletPaidAmount,
      BankPaidAmount: response.bankPaidAmount,
      Status: response.status,
      UserId: response.userId,
      UserName: response.userName,
      PeopleGroupId: response.peopleGroupId,
      PeopleGroupName: response.peopleGroupName,
      CreatedAt: response.createdAt,
      Items: (response.items ?? []).map((item) => ({
        Id: item.id,
        ProductId: item.productId,
        ProductName: item.productName?.trim() || "یافت نشد",
        ProductCode: item.productCode?.trim() || null,
        ProviderId: item.providerId,
        ProviderName: item.providerName?.trim() || "یافت نشد",
        ColorId: item.colorId ?? 0,
        ColorName: item.colorName?.trim() || "یافت نشد",
        SizeUnitId: item.sizeUnitId ?? 0,
        SizeName: item.sizeName?.trim() || "یافت نشد",
        Count: item.count,
        OurPrice: item.ourPrice,
        RealPrice: item.realPrice,
        ServiceCostCategoryId: item.serviceCostCategoryId,
        ServiceCost: item.serviceCost,
      })),
      WalletPayments: (response.walletPayments ?? []).map((payment) => ({
        ProviderId: payment.providerId,
        ProviderName: payment.providerName?.trim() || "یافت نشد",
        Amount: payment.amount,
      })),
      BankPayments: (response.bankPayments ?? []).map((payment) => ({
        Amount: payment.amount,
        TransactionId: payment.transactionId,
      })),
    };
  };
}
