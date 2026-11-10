import { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import { GetActivityTypesServiceOutputDTO } from "../DTOs/Output/GetActivityTypesServiceOutputDTO";
import { IGetActivityTypesService } from "../Interfaces/IGetActivityTypesService";

export class GetActivityTypesService implements IGetActivityTypesService {
  private readonly repo: IRepository;

  constructor() {
    this.repo = new Repository();
  }

  GetActivityTypes = (): GetActivityTypesServiceOutputDTO[] => {
    return this.repo.Attributes.GetActivityTypes().map((response) => ({
      Id: Number(response.id),
      Name: response.title,
    }));
  };
}
