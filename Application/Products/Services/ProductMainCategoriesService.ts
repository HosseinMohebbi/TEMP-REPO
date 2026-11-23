import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";

export type ProductMainCategoryItemDTO = {
  Id: number;
  Name: string;
  Code: string;
  ImageFileId: number | null;
};

export class ProductMainCategoriesService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetAll = async (): Promise<ProductMainCategoryItemDTO[]> => {
    const items = await this.repo.Attributes.GetProductMainCategories();
    return items.map((item) => ({
      Id: item.id,
      Name: item.name ?? "",
      Code: item.code ?? "",
      ImageFileId: item.imageFileId ?? null,
    }));
  };
}
