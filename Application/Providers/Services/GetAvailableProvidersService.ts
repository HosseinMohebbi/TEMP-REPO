import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import { ProviderTypeLabels } from "../Constants/ProviderConstants";
import type { GetAvailableProvidersServiceOutputDTO } from "../DTOs/Output/GetAvailableProvidersServiceOutputDTO";
import type { IGetAvailableProvidersService } from "../Interfaces/IGetAvailableProvidersService";

export class GetAvailableProvidersService
  implements IGetAvailableProvidersService
{
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetAvailable =
    async (): Promise<GetAvailableProvidersServiceOutputDTO> => {
      const response = await this.repo.Provider.GetAvailableProviders();

      return {
        Items: (response.providers ?? []).map((item) => ({
          Id: item.id,
          Name: item.name ?? "",
          ProviderType: item.providerType,
          ProviderTypeLabel:
            ProviderTypeLabels[item.providerType] ??
            String(item.providerType),
          IsActive: item.isActive,
        })),
      };
    };
}
