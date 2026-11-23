import { PricingPolicy } from "@/Application/Domain/Enums/PricingPolicy";
import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import type { GetProductProvidersResponseProviderItem } from "@/Application/Repos/Product/Models/Responses/GetProductProvidersResponse";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetProductProvidersServiceInputDTO } from "../DTOs/Input/GetProductProvidersServiceInputDTO";
import type { GetProductProvidersServiceOutputDTO } from "../DTOs/Output/GetProductProvidersServiceOutputDTO";
import type { IGetProductProvidersService } from "../Interfaces/IGetProductProvidersService";

function resolvePricingPolicy(value: unknown): PricingPolicy {
  if (value === PricingPolicy.FREE || value === PricingPolicy.DISCOUNT) {
    return value;
  }

  if (typeof value === "string") {
    const upper = value.trim().toUpperCase();
    if (upper === "FREE") {
      return PricingPolicy.FREE;
    }
    if (upper === "DISCOUNT") {
      return PricingPolicy.DISCOUNT;
    }
  }

  return PricingPolicy.DISCOUNT;
}

export class GetProductProvidersService implements IGetProductProvidersService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetProviders = async (
    input: GetProductProvidersServiceInputDTO,
  ): Promise<GetProductProvidersServiceOutputDTO> => {
    if (!Number.isFinite(input.ProductId) || input.ProductId <= 0) {
      throw new Error("شناسه کالا نامعتبر است.");
    }

    const response = await this.repo.Product.GetProviders(input.ProductId);

    return {
      Providers: (response.providers ?? []).map((item) => {
        const raw = item as GetProductProvidersResponseProviderItem & {
          Id?: number;
          Name?: string;
        };
        const id = Number(raw.id ?? raw.Id);

        return {
          Id: Number.isFinite(id) ? id : 0,
          Name: (raw.name ?? raw.Name ?? "").trim(),
          InStock: item.inStock ?? 0,
          MaxOrdersCount: item.maxOrdersCount ?? 0,
          PricingPolicy: {
            PricingPolicy: resolvePricingPolicy(
              item.pricingPolicy?.pricingPolicy,
            ),
            Discount: item.pricingPolicy?.discount ?? 0,
          },
          AvailableBalance: item.availbleBalance ?? 0,
          ApplicantPrice: item.applicantPrice ?? 0,
        };
      }),
    };
  };
}
