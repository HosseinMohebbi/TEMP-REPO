import type { IHttp } from "@/Application/Http/Interfaces/IHttp";
import type {
  CreateProviderRequest,
  GetAllProvidersRequest,
  IProviderRepository,
} from "@/Application/Repos/Interface/IProviderRepository";
import type { ApiEnvelope } from "@/Application/Repos/Models/ApiEnvelope";
import type { CreateProviderResponse } from "@/Application/Repos/Models/CreateProviderResponse";
import type { GetAllProvidersResponse } from "@/Application/Repos/Models/GetAllProvidersResponse";

export class ProviderRepository implements IProviderRepository {
  private readonly _http: IHttp;

  constructor(http: IHttp) {
    this._http = http;
  }

  GetAll = async (
    request: GetAllProvidersRequest,
  ): Promise<GetAllProvidersResponse> => {
    const response = await this._http.fetch<
      ApiEnvelope<GetAllProvidersResponse>
    >({
      url: "/Provider/getall",
      method: "GET",
      query: {
        SearchQuery: request.searchQuery,
        IsActive: request.isActive,
        ProviderType: request.providerType,
        PricingPolicy: request.pricingPolicy,
        Page: request.page,
        PageSize: request.pageSize,
      },
    });

    return (
      response.data.data ?? {
        data: [],
        page: 1,
        totalPages: 1,
        totalCount: 0,
        pageSize: request.pageSize ?? 10,
      }
    );
  };

  Create = async (
    request: CreateProviderRequest,
  ): Promise<CreateProviderResponse> => {
    const response = await this._http.fetch<
      ApiEnvelope<CreateProviderResponse>
    >({
      url: "/Provider/create",
      method: "POST",
      body: {
        name: request.name,
        providerType: request.providerType,
        isActive: request.isActive,
        description: request.description,
        pricingPolicy: request.pricingPolicy,
        maxOrdersCount: request.maxOrdersCount,
        users: request.users,
      },
    });

    if (!response.ok || !response.data.data) {
      throw new Error(
        response.data.errors?.[0] ?? "ثبت تأمین‌کننده ناموفق بود.",
      );
    }

    return response.data.data;
  };

  Activate = async (id: number): Promise<void> => {
    const response = await this._http.fetch<ApiEnvelope<unknown>>({
      url: `/Provider/active/${id}`,
      method: "PUT",
    });

    if (!response.ok) {
      throw new Error(
        response.data.errors?.[0] ?? "فعال‌سازی تأمین‌کننده ناموفق بود.",
      );
    }
  };

  Deactivate = async (id: number): Promise<void> => {
    const response = await this._http.fetch<ApiEnvelope<unknown>>({
      url: `/Provider/deactive/${id}`,
      method: "PUT",
    });

    if (!response.ok) {
      throw new Error(
        response.data.errors?.[0] ?? "غیرفعال‌سازی تأمین‌کننده ناموفق بود.",
      );
    }
  };
}
