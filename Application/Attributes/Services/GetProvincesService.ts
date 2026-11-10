import { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import { GetProvincesServiceOutputDTO } from "../DTOs/Output/GetProvincesServiceOutputDTO";
import { IGetProvincesService } from "../Interfaces/IGetProvincesService";

export class GetProvincesService implements IGetProvincesService {
  private readonly repo: IRepository;

  constructor() {
    this.repo = new Repository();
  }

  GetProvinces = (): GetProvincesServiceOutputDTO[] => {
    return this.repo.Attributes.GetProvinces().map((response) => ({
      Id: Number(response.id),
      Name: response.title,
    }));
  };
}
