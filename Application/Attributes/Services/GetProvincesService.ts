import { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import { GetProvincesServiceOutputDTO } from "../DTOs/Output/GetProvincesServiceOutputDTO";
import { IGetProvincesService } from "../Interfaces/IGetProvincesService";

export class GetProvincesService implements IGetProvincesService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetProvinces = async (): Promise<GetProvincesServiceOutputDTO[]> => {
    const provinces = await this.repo.Attributes.GetProvinces();
    return provinces.map((response) => ({
      Id: response.id,
      Name: response.name,
    }));
  };
}
