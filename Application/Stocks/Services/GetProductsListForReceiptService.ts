import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetProductsListForReceiptServiceOutputDTO } from "../DTOs/Output/GetProductsListForReceiptServiceOutputDTO";
import type { IGetProductsListForReceiptService } from "../Interfaces/IGetProductsListForReceiptService";

const orNotFound = (value: string | null | undefined) => {
  const trimmed = (value ?? "").trim();
  return trimmed.length > 0 ? trimmed : "یافت نشد";
};

export class GetProductsListForReceiptService
  implements IGetProductsListForReceiptService
{
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetAll = async (): Promise<GetProductsListForReceiptServiceOutputDTO> => {
    const response = await this.repo.Stock.GetProductsListForReceipt();

    return {
      Items: (response.products ?? []).map((item) => ({
        Id: item.id,
        Name: orNotFound(item.name),
        ProductCode: orNotFound(item.productCode),
        ProductUnit: item.productUnit,
        ProductUnitCount: item.productUnitCount ?? 0,
      })),
    };
  };
}
