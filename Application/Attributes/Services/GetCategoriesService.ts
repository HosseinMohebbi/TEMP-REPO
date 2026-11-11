import type { IHttp } from "@/Application/Http/Interfaces/IHttp";
import { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { IGetCategoriesService } from "../Interfaces/IGetCategoriesService";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import { GetCategoriesServiceOutputDTO } from "../DTOs/Output/GetCategoriesServiceOutputDTO";

export class GetCategoriesService implements IGetCategoriesService {
  private readonly repo: IRepository;

  constructor(http: IHttp) {
    this.repo = new Repository(http);
  }

  GetCategories = async (): Promise<GetCategoriesServiceOutputDTO[]> => {
    const categories = await this.repo.Attributes.GetCategories();

    return categories.map((response) => ({
      Id: response.id,
      Name: response.name,
      Description: response.description,
      ImageFileId: response.imageFileId,
    }));
  };
}
