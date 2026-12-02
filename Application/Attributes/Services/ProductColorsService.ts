import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { AttributeMutationServiceOutputDTO } from "../DTOs/Output/AttributeMutationServiceOutputDTO";
import { resolveIsActive } from "../Utils/resolveIsActive";

export type ProductColorItemDTO = {
  Id: number;
  Name: string;
  MainColor: number;
  IsActive: boolean;
};

export class ProductColorsService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetAll = async (isActive?: boolean): Promise<ProductColorItemDTO[]> => {
    const items = await this.repo.Attributes.GetProductColors(isActive);
    return items.map((item) => ({
      Id: item.id,
      Name: item.name ?? "",
      MainColor: item.mainColor,
      IsActive: resolveIsActive(item),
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

  Active = async (id: number): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.ActiveProductColor(id);
      return { Success: true, Message: "رنگ با موفقیت فعال شد." };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error ? error.message : "فعال‌سازی رنگ ناموفق بود.",
      };
    }
  };

  DeActive = async (id: number): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.DeActiveProductColor(id);
      return { Success: true, Message: "رنگ با موفقیت غیرفعال شد." };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "غیرفعال‌سازی رنگ ناموفق بود.",
      };
    }
  };
}
