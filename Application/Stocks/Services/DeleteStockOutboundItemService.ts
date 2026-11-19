import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { DeleteStockOutboundItemServiceInputDTO } from "../DTOs/Input/DeleteStockOutboundItemServiceInputDTO";
import type { DeleteStockOutboundItemServiceOutputDTO } from "../DTOs/Output/DeleteStockOutboundItemServiceOutputDTO";
import type { IDeleteStockOutboundItemService } from "../Interfaces/IDeleteStockOutboundItemService";

export class DeleteStockOutboundItemService
  implements IDeleteStockOutboundItemService
{
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Delete = async (
    input: DeleteStockOutboundItemServiceInputDTO,
  ): Promise<DeleteStockOutboundItemServiceOutputDTO> => {
    if (
      !Number.isFinite(input.StockOutboundItemId) ||
      input.StockOutboundItemId <= 0
    ) {
      throw new Error("شناسه آیتم خروج انبار نامعتبر است.");
    }

    const response = await this.repo.Stock.SoftDeleteOutboundItem(
      input.StockOutboundItemId,
    );

    return {
      StockOutboundItemId: response.stockOutboundItemId,
      Message: "آیتم خروج انبار با موفقیت حذف شد.",
    };
  };
}
