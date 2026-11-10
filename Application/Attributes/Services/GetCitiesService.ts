import { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import { GetCitiesServiceOutputDTO } from "../DTOs/Output/GetCitiesServiceOutputDTO";
import { IGetCitiesService } from "../Interfaces/IGetCitiesService";

export class GetCitiesService implements IGetCitiesService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetCities = async (
    provinceId?: number,
  ): Promise<GetCitiesServiceOutputDTO[]> => {
    const cities = await this.repo.Attributes.GetCities(provinceId);
    return cities.map((response) => ({
      Id: response.id,
      Name: response.name,
      ProvinceId: response.provinceId,
    }));
  };
}
