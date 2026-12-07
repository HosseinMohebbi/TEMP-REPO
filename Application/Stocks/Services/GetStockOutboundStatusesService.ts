import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";

export type StockOutboundStatusItemDTO = {
  Id: number;
  Name: string;
};

export class GetStockOutboundStatusesService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetAll = async (): Promise<StockOutboundStatusItemDTO[]> => {
    const items = await this.repo.Stock.GetStockOutboundStatuses();
    return items.map((item) => ({
      Id: item.id,
      Name: item.name ?? "",
    }));
  };
}
