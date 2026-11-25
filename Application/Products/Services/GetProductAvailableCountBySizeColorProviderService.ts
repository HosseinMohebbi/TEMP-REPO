import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetProductAvailableCountBySizeColorProviderServiceInputDTO } from "../DTOs/Input/GetProductAvailableCountBySizeColorProviderServiceInputDTO";
import type { GetProductAvailableCountBySizeColorProviderServiceOutputDTO } from "../DTOs/Output/GetProductAvailableCountBySizeColorProviderServiceOutputDTO";
import type { IGetProductAvailableCountBySizeColorProviderService } from "../Interfaces/IGetProductAvailableCountBySizeColorProviderService";

export class GetProductAvailableCountBySizeColorProviderService
  implements IGetProductAvailableCountBySizeColorProviderService
{
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetAvailableCount = async (
    input: GetProductAvailableCountBySizeColorProviderServiceInputDTO,
  ): Promise<GetProductAvailableCountBySizeColorProviderServiceOutputDTO> => {
    if (!Number.isFinite(input.ProductId) || input.ProductId <= 0) {
      throw new Error("شناسه کالا نامعتبر است.");
    }
    if (!Number.isFinite(input.ColorId) || input.ColorId <= 0) {
      throw new Error("شناسه رنگ نامعتبر است.");
    }
    if (!Number.isFinite(input.SizeUnitId) || input.SizeUnitId < 0) {
      throw new Error("شناسه سایز نامعتبر است.");
    }
    if (!Number.isFinite(input.ProviderId) || input.ProviderId <= 0) {
      throw new Error("شناسه تأمین‌کننده نامعتبر است.");
    }

    const response =
      await this.repo.Product.GetAvailableCountBySizeColorProvider({
        productId: input.ProductId,
        colorId: input.ColorId,
        sizeUnitId: input.SizeUnitId,
        providerId: input.ProviderId,
      });

    return {
      MaxAvailable: Math.max(0, Number(response.maxAvailable) || 0),
    };
  };
}
