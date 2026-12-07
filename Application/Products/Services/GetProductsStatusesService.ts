import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetProductsStatusesServiceOutputDTO } from "../DTOs/Output/GetProductsStatusesServiceOutputDTO";
import type { IGetProductsStatusesService } from "../Interfaces/IGetProductsStatusesService";

export class GetProductsStatusesService implements IGetProductsStatusesService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetStatuses = async (): Promise<GetProductsStatusesServiceOutputDTO> => {
    const response = await this.repo.Admin.GetProductsStatuses();

    return {
      TotalProductsCount: Number(response.totalProductsCount ?? 0),
      PublishedProductsCount: Number(response.publishedProductsCount ?? 0),
      PendingProductsCount: Number(response.pendingProductsCount ?? 0),
      MainCategoriesCount: Number(response.mainCategoriesCount ?? 0),
    };
  };
}
