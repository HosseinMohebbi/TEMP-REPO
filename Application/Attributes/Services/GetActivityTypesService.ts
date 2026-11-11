import type { IHttp } from "@/Application/Http/Interfaces/IHttp";
import { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import { GetActivityTypesServiceOutputDTO } from "../DTOs/Output/GetActivityTypesServiceOutputDTO";
import { IGetActivityTypesService } from "../Interfaces/IGetActivityTypesService";

export class GetActivityTypesService implements IGetActivityTypesService {
  private readonly repo: IRepository;

  constructor(http: IHttp) {
    this.repo = new Repository(http);
  }

  GetActivityTypes = async (): Promise<GetActivityTypesServiceOutputDTO[]> => {
    const activityTypes = await this.repo.Attributes.GetActivityTypes();

    return activityTypes.map((response) => ({
      Id: response.id,
      Name: response.name,
    }));
  };
}
