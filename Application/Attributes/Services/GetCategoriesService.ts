import { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import { GetCategoriesServiceOutputDTO } from "../DTOs/Output/GetCategoriesServiceOutputDTO";
import { IGetCategoriesService } from "../Interfaces/IGetCategoriesService";

export class GetCategoriesService implements IGetCategoriesService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetCategories = async (): Promise<GetCategoriesServiceOutputDTO[]> => {
    const categories = await this.repo.Attributes.GetCategories();
    return categories.map((response) => ({
      Id: response.id,
      Name: response.name,
      Description: response.description,
      Code: response.code ?? "",
      ImageFileId:
        response.imageFileId == null || response.imageFileId === ""
          ? null
          : Number(response.imageFileId),
    }));
  };
}
