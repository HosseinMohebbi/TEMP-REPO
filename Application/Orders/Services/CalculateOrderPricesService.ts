import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import type { ValidateOrderRequestItem } from "@/Application/Repos/Order/Models/Requests/ValidateOrderRequest";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { CalculateOrderPricesServiceInputDTO } from "../DTOs/Inputs/CalculateOrderPricesServiceInputDTO";
import type { CalculateOrderPricesServiceOutputDTO } from "../DTOs/Outputs/CalculateOrderPricesServiceOutputDTO";
import type { ICalculateOrderPricesService } from "../Interfaces/ICalculateOrderPricesService";

function lineLabel(item: {
  ProductId: number;
  ProviderId: number;
}): string {
  return `کالا #${item.ProductId} / تأمین‌کننده #${item.ProviderId}`;
}

export class CalculateOrderPricesService
  implements ICalculateOrderPricesService
{
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  CalculatePrices = async (
    input: CalculateOrderPricesServiceInputDTO,
  ): Promise<CalculateOrderPricesServiceOutputDTO> => {
    const rawItems = input.Items ?? [];
    if (rawItems.length === 0) {
      throw new Error("حداقل یک آیتم برای محاسبه قیمت سفارش الزامی است.");
    }

    const items: ValidateOrderRequestItem[] = [];

    for (const raw of rawItems) {
      const productId = Number(raw.ProductId);
      const providerId = Number(raw.ProviderId);
      const count = Math.floor(Number(raw.Count));
      const colorId = Number(raw.ColorId);
      const sizeUnitId = Number(raw.SizeUnitId);
      const needyPersonIds = (raw.NeedyPersonIds ?? [])
        .map(Number)
        .filter((id) => Number.isFinite(id) && id > 0);

      if (!Number.isFinite(productId) || productId <= 0) {
        throw new Error("شناسه کالا نامعتبر است.");
      }
      if (!Number.isFinite(providerId) || providerId <= 0) {
        throw new Error(`شناسه تأمین‌کننده برای ${lineLabel(raw)} نامعتبر است.`);
      }
      if (!Number.isFinite(count) || count <= 0) {
        throw new Error(`تعداد سفارش برای ${lineLabel(raw)} نامعتبر است.`);
      }
      if (!Number.isFinite(colorId) || colorId <= 0) {
        throw new Error(`رنگ برای ${lineLabel(raw)} انتخاب نشده است.`);
      }
      if (!Number.isFinite(sizeUnitId) || sizeUnitId < 0) {
        throw new Error(`سایز برای ${lineLabel(raw)} نامعتبر است.`);
      }

      items.push({
        productId,
        providerId,
        count,
        colorId,
        sizeUnitId,
        needyPersonIds,
      });
    }

    const response = await this.repo.Order.CalculatePrices({ items });

    return {
      TotalOrderAmount: response.totalOrderAmount,
      WalletWithdrawableAmount: response.walletWithdrawableAmount,
      ApplicantPayableAmount: response.applicantPayableAmount,
      TotalServiceCost: response.totalServiceCost,
      FinalPayableAmount: response.finalPayableAmount,
    };
  };
}
