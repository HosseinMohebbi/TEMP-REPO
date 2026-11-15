import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { AttributeMutationServiceOutputDTO } from "../DTOs/Output/AttributeMutationServiceOutputDTO";

export type ProductColorItemDTO = {
  Id: number;
  Name: string;
  MainColor: number;
};

export class ProductColorsService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetAll = async (): Promise<ProductColorItemDTO[]> => {
    const items = await this.repo.Attributes.GetProductColors();
    return items.map((item) => ({
      Id: item.id,
      Name: item.name ?? "",
      MainColor: item.mainColor,
    }));
  };

  Create = async (input: {
    Name: string;
    MainColor: number;
  }): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.CreateProductColor({
        name: input.Name,
        mainColor: input.MainColor,
      });
      return { Success: true, Message: "رنگ با موفقیت ثبت شد." };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error ? error.message : "ثبت رنگ ناموفق بود.",
      };
    }
  };

  Update = async (input: {
    Id: number;
    Name: string;
    MainColor: number;
  }): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.UpdateProductColor(input.Id, {
        name: input.Name,
        mainColor: input.MainColor,
      });
      return { Success: true, Message: "رنگ با موفقیت به‌روزرسانی شد." };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error ? error.message : "ویرایش رنگ ناموفق بود.",
      };
    }
  };
}
