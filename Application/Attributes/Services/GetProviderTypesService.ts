import { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import { GetProviderTypesServiceOutputDTO } from "../DTOs/Output/GetProviderTypesServiceOutputDTO";
import { IGetProviderTypesService } from "../Interfaces/IGetProviderTypesService";

export class GetProviderTypesService implements IGetProviderTypesService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetProviderTypes = async (): Promise<GetProviderTypesServiceOutputDTO[]> => {
    const providerTypes = await this.repo.Attributes.GetProviderTypes();
    return providerTypes.map((response) => ({
      Id: response.id,
      Name: response.name,
    }));
  };
}
