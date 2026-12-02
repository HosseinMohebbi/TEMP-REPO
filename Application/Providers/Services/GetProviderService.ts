import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetProviderServiceInputDTO } from "../DTOs/Input/GetProviderServiceInputDTO";
import type { GetProviderServiceOutputDTO } from "../DTOs/Output/GetProviderServiceOutputDTO";
import type { IGetProviderService } from "../Interfaces/IGetProviderService";

export class GetProviderService implements IGetProviderService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Get = async (
    input: GetProviderServiceInputDTO,
  ): Promise<GetProviderServiceOutputDTO> => {
    const response = await this.repo.Provider.Get(input.Id);

    return {
      Id: response.id,
      Name: response.name,
      ProviderType: response.providerType,
      IsActive: response.isActive,
      Description: response.description ?? "",
      PricingPolicy: response.pricingPolicy,
      Discount: response.discount ?? 0,
      MaxOrdersCount: response.maxOrdersCount,
      IsPublic: response.isPublic,
    };
  };
}
