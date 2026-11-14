import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { DeleteStockManagerServiceOutputDTO } from "../DTOs/Output/DeleteStockManagerServiceOutputDTO";
import type { IDeleteStockManagerService } from "../Interfaces/IDeleteStockManagerService";

export class DeleteStockManagerService implements IDeleteStockManagerService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Delete = async (
    stockManagerId: number,
  ): Promise<DeleteStockManagerServiceOutputDTO> => {
    try {
      await this.repo.Stock.SoftDeleteKeeper(stockManagerId);

      return {
        Success: true,
        Message: "انباردار با موفقیت حذف شد.",
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error ? error.message : "حذف انباردار ناموفق بود.",
      };
    }
  };
}
