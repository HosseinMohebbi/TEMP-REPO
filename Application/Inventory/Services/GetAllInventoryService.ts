import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetAllInventoryInputDTO } from "../DTOs/Inputs/GetAllInventoryInputDTO";
import type { GetAllInventoryOutputDTO } from "../DTOs/Outputs/GetAllInventoryOutputDTO";
import type { IGetAllInventoryService } from "../Interfaces/IGetAllInventoryService";

export class GetAllInventoryService implements IGetAllInventoryService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetAll = async (
    input: GetAllInventoryInputDTO = {},
  ): Promise<GetAllInventoryOutputDTO> => {
    const pageSize = input.PageSize ?? 10;
    const response = await this.repo.Inventory.GetAll({
      productName: input.ProductName,
      productCode: input.ProductCode,
      providerId: input.ProviderId,
      storagePositionId: input.StoragePositionId,
      pricingPolicy: input.PricingPolicy,
      page: input.Page ?? 1,
      pageCount: pageSize,
    });

    return {
      Items: (response.items ?? []).map((item) => {
        const raw = item as typeof item & Record<string, unknown>;
        const positions = (raw.storagePositions ??
          raw.StoragePositions ??
          []) as {
          id?: number;
          Id?: number;
          name?: string;
          Name?: string;
        }[];

        return {
          Id: Number(raw.id ?? raw.Id ?? 0),
          ProductId: Number(raw.productId ?? raw.ProductId ?? 0),
          ProductName: String(raw.productName ?? raw.ProductName ?? ""),
          ProductCode: String(raw.productCode ?? raw.ProductCode ?? ""),
          PictureFileId: (() => {
            const value = raw.pictureFileId ?? raw.PictureFileId;
            if (value == null || value === "") {
              return null;
            }
            const parsed = Number(value);
            return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
          })(),
          StockId: Number(raw.stockId ?? raw.StockId ?? 0),
          StockName: String(raw.stockName ?? raw.StockName ?? ""),
          CurrentCount: Number(raw.currentCount ?? raw.CurrentCount ?? 0),
          OrderableCount: Number(raw.orderableCount ?? raw.OrderableCount ?? 0),
          UnitName: String(raw.unitName ?? raw.UnitName ?? "عدد"),
          ProviderId: Number(raw.providerId ?? raw.ProviderId ?? 0),
          ProviderName: String(raw.providerName ?? raw.ProviderName ?? ""),
          PricingPolicy: Number(
            raw.pricingPolicy ?? raw.PricingPolicy ?? 0,
          ) as typeof item.pricingPolicy,
          StoragePositions: positions.map((position) => ({
            Id: Number(position.id ?? position.Id ?? 0),
            Name: String(position.name ?? position.Name ?? ""),
          })),
        };
      }),
      Page: response.page || 1,
      TotalPages: Math.max(
        Math.ceil((response.totalCount ?? 0) / pageSize) || 1,
        1,
      ),
      TotalCount: response.totalCount ?? 0,
      PageSize: pageSize,
    };
  };
}
