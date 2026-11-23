import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";

export type ProductUnitItemDTO = {
  Id: number;
  Name: string;
  Count: number;
};

export class ProductUnitsService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetAll = async (): Promise<ProductUnitItemDTO[]> => {
    const items = await this.repo.Attributes.GetProductUnits();
    return items.map((item) => ({
      Id: item.id,
      Name: item.name ?? "",
      Count: item.count ?? 0,
    }));
  };
}
