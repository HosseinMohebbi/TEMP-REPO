import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import { ProviderTypeLabels } from "../Constants/ProviderConstants";
import type { GetAllProvidersServiceInputDTO } from "../DTOs/Input/GetAllProvidersServiceInputDTO";
import type { GetAllProvidersServiceOutputDTO } from "../DTOs/Output/GetAllProvidersServiceOutputDTO";
import type { IGetAllProvidersService } from "../Interfaces/IGetAllProvidersService";

export class GetAllProvidersService implements IGetAllProvidersService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetAll = async (
    input: GetAllProvidersServiceInputDTO = {},
  ): Promise<GetAllProvidersServiceOutputDTO> => {
    const response = await this.repo.Provider.GetAll({
      searchQuery: input.SearchQuery,
      isActive: input.IsActive,
      providerType: input.ProviderType,
      pricingPolicy: input.PricingPolicy,
      page: input.Page ?? 1,
      pageSize: input.PageSize ?? 10,
    });

    return {
      Items: response.data.map((item) => ({
        Id: item.id,
        Name: item.name,
        ProviderType: item.providerType,
        ProviderTypeLabel:
          ProviderTypeLabels[item.providerType] ?? String(item.providerType),
        IsActive: item.isActive,
        IsPublic: item.isPublic,
      })),
      Page: response.page,
      TotalPages: response.totalPages,
      TotalCount: response.totalCount,
      PageSize: response.pageSize,
    };
  };
}
