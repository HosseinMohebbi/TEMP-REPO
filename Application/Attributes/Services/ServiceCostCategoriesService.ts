import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { AttributeMutationServiceOutputDTO } from "../DTOs/Output/AttributeMutationServiceOutputDTO";

export type ServiceCostCategoryCostItemDTO = {
  Id: number;
  Cost: number;
};

export type ServiceCostCategoryItemDTO = {
  Id: number;
  Name: string;
  Costs: ServiceCostCategoryCostItemDTO[];
  CurrentCost: number | null;
};

export type ServiceCostCategoryPriceItemDTO = {
  Id: number;
  Cost: number;
  IsActive: boolean;
  CreatedAt: string;
};

export type ServiceCostCategoryPriceListDTO = {
  ServiceCostCategoryId: number;
  ServiceCostCategoryName: string;
  Prices: ServiceCostCategoryPriceItemDTO[];
};

function resolveCurrentCost(
  costs: ServiceCostCategoryCostItemDTO[],
): number | null {
  if (costs.length === 0) {
    return null;
  }

  return costs[0]?.Cost ?? null;
}

export class ServiceCostCategoriesService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetAll = async (): Promise<ServiceCostCategoryItemDTO[]> => {
    const items = await this.repo.Attributes.GetServiceCostCategories();
    return items.map((item) => {
      const costs = (item.costs ?? []).map((cost) => ({
        Id: cost.id,
        Cost: cost.cost,
      }));

      return {
        Id: item.id,
        Name: item.name ?? "",
        Costs: costs,
        CurrentCost: resolveCurrentCost(costs),
      };
    });
  };

  GetPriceList = async (
    serviceCostCategoryId: number,
  ): Promise<ServiceCostCategoryPriceListDTO> => {
    const response =
      await this.repo.Attributes.GetServiceCostCategoryPriceList({
        serviceCostCategoryId,
      });

    return {
      ServiceCostCategoryId: response.serviceCostCategoryId,
      ServiceCostCategoryName: response.serviceCostCategoryName ?? "",
      Prices: (response.prices ?? []).map((price) => ({
        Id: price.id,
        Cost: price.cost,
        IsActive: Boolean(price.isActive),
        CreatedAt: price.createdAt ?? "",
      })),
    };
  };

  Create = async (input: {
    Name: string;
    Cost: number;
  }): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.CreateServiceCostCategory({
        name: input.Name,
        cost: input.Cost,
      });
      return { Success: true, Message: "تعرفه خدمات با موفقیت ثبت شد." };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "ثبت تعرفه خدمات ناموفق بود.",
      };
    }
  };

  CreateNewPrice = async (input: {
    Id: number;
    Cost: number;
  }): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.CreateNewPriceForServiceCostCategory(
        input.Id,
        {
          cost: input.Cost,
        },
      );
      return {
        Success: true,
        Message: "هزینه جدید تعرفه با موفقیت ثبت شد.",
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "ثبت هزینه جدید تعرفه ناموفق بود.",
      };
    }
  };
}
