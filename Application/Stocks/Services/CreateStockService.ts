import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { CreateStockServiceInputDTO } from "../DTOs/Input/CreateStockServiceInputDTO";
import type { CreateStockServiceOutputDTO } from "../DTOs/Output/CreateStockServiceOutputDTO";
import type { ICreateStockService } from "../Interfaces/ICreateStockService";

export class CreateStockService implements ICreateStockService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Create = async (
    input: CreateStockServiceInputDTO,
  ): Promise<CreateStockServiceOutputDTO> => {
    try {
      const response = await this.repo.Stock.Create({
        name: input.Name,
        address: input.Address,
      });

      return {
        Success: true,
        Message: "انبار با موفقیت ثبت شد.",
        StockId: response.stockId,
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error ? error.message : "ثبت انبار ناموفق بود.",
        StockId: null,
      };
    }
  };
}
