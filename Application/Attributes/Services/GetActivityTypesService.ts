import type { IHttpMethod } from "@/Application/interfaces/IHttpMethod";
import { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import { GetActivityTypesServiceOutputDTO } from "../DTOs/Output/GetActivityTypesServiceOutputDTO";
import { IGetActivityTypesService } from "../Interfaces/IGetActivityTypesService";

/** @deprecated Prefer GetProviderTypesService; kept for existing admin UI call sites. */
export class GetActivityTypesService implements IGetActivityTypesService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetActivityTypes = async (): Promise<GetActivityTypesServiceOutputDTO[]> => {
    const providerTypes = await this.repo.Attributes.GetProviderTypes();

    return providerTypes.map((response) => ({
      Id: response.id,
      Name: response.name,
    }));
  };
}
