import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetStockReceiptServiceInputDTO } from "../DTOs/Input/GetStockReceiptServiceInputDTO";
import type { GetStockReceiptServiceOutputDTO } from "../DTOs/Output/GetStockReceiptServiceOutputDTO";
import type { IGetStockReceiptService } from "../Interfaces/IGetStockReceiptService";

const orNotFound = (value: string | null | undefined) => {
  const trimmed = (value ?? "").trim();
  return trimmed.length > 0 ? trimmed : "یافت نشد";
};

export class GetStockReceiptService implements IGetStockReceiptService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetById = async (
    input: GetStockReceiptServiceInputDTO,
  ): Promise<GetStockReceiptServiceOutputDTO> => {
    if (!Number.isFinite(input.ReceiptId) || input.ReceiptId <= 0) {
      throw new Error("شناسه رسید انبار نامعتبر است.");
    }

    const response = await this.repo.Stock.GetReceipt(input.ReceiptId);

    return {
      CreatedAt: response.createdAt,
      DelivererName: orNotFound(response.delivererName),
      ProductTypeCount: response.productTypeCount,
      ProductsCount: response.productsCount,
      ReceiptCode: orNotFound(response.receiptCode),
      Description: orNotFound(response.description),
      Provider: {
        Id: response.provider.id,
        Name: orNotFound(response.provider.name),
      },
      ApplicantUser: {
        Id: response.applicantUser.id,
        Name: orNotFound(response.applicantUser.name),
      },
      Stock: {
        Id: response.stock.id,
        Name: orNotFound(response.stock.name),
      },
      ReceivedProducts: (response.receivedProducts ?? []).map((item) => ({
        Id: item.id,
        ProductName: orNotFound(item.productName),
        ProductCode: orNotFound(item.productCode),
        Count: item.count,
        UnitSizeName: orNotFound(item.unitSizeName),
        StockName: orNotFound(item.stockName),
        StockPosition: orNotFound(item.stockPosition),
      })),
    };
  };
}
