import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";

export type GetProviderStocksItemServiceOutputDTO = {
  Id: number;
  Name: string;
};

export type GetProviderStocksServiceOutputDTO = {
  Items: GetProviderStocksItemServiceOutputDTO[];
};

export class GetProviderStocksService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetAll = async (): Promise<GetProviderStocksServiceOutputDTO> => {
    const response = await this.repo.Stock.GetAll({
      page: 1,
      pageCount: 100,
    });

    return {
      Items: (response.stocks ?? []).map((item) => ({
        Id: item.id,
        Name: (item.name ?? "").trim() || "یافت نشد",
      })),
    };
  };
}
