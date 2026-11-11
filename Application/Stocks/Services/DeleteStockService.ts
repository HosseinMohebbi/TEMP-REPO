import type { IHttp } from "@/Application/Http/Interfaces/IHttp";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { DeleteStockServiceOutputDTO } from "../DTOs/Output/DeleteStockServiceOutputDTO";
import type { IDeleteStockService } from "../Interfaces/IDeleteStockService";

export class DeleteStockService implements IDeleteStockService {
  private readonly repo: IRepository;

  constructor(http: IHttp) {
    this.repo = new Repository(http);
  }

  Delete = async (stockId: number): Promise<DeleteStockServiceOutputDTO> => {
    try {
      await this.repo.Stock.SoftDelete(stockId);

      return {
        Success: true,
        Message: "انبار با موفقیت حذف شد.",
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error ? error.message : "حذف انبار ناموفق بود.",
      };
    }
  };
}
