import { ApiResponse } from "@/Application/Repos/Models/ApiResponse";
import { IProviderRepository } from "@/Application/Repos/Provider/Interface/IProviderRepository";
import { CreateProviderRequest } from "@/Application/Repos/Provider/Models/Requests/CreateProviderRequest";
import { CreateProviderUsersRequest } from "@/Application/Repos/Provider/Models/Requests/CreateProviderUsersRequest";
import { GetAllProvidersRequest } from "@/Application/Repos/Provider/Models/Requests/GetAllProvidersRequest";
import { UpdateProviderRequest } from "@/Application/Repos/Provider/Models/Requests/UpdateProviderRequest";
import { ChangeProviderStatusResponse } from "@/Application/Repos/Provider/Models/Responses/ChangeProviderStatusResponse";
import { CreateProviderResponse } from "@/Application/Repos/Provider/Models/Responses/CreateProviderResponse";
import { CreateProviderUsersResponse } from "@/Application/Repos/Provider/Models/Responses/CreateProviderUsersResponse";
import { GetAllProvidersResponse } from "@/Application/Repos/Provider/Models/Responses/GetAllProvidersResponse";
import { GetAvailableProvidersResponse } from "@/Application/Repos/Provider/Models/Responses/GetAvailableProvidersResponse";
import { GetProviderResponse } from "@/Application/Repos/Provider/Models/Responses/GetProviderResponse";
import { GetProviderUsersResponse } from "@/Application/Repos/Provider/Models/Responses/GetProviderUsersResponse";
import { UpdateProviderResponse } from "@/Application/Repos/Provider/Models/Responses/UpdateProviderResponse";
import { SoftDeleteProviderResponse } from "@/Application/Repos/Provider/Models/Responses/SoftDeleteProviderResponse";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { getApiErrorMessage } from "@/Application/utils/getApiErrorMessage";
import { backendUrl } from "@/Infrastructure/Config/backendUrl";

export class ProviderRepository implements IProviderRepository {
  constructor(private readonly _http: IHttpMethod) {}

  Create = async (
    request: CreateProviderRequest,
  ): Promise<CreateProviderResponse> => {
    const response = await this._http.Fetch(`${backendUrl("/api/Provider/create")}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(request),
    });
    const payload: ApiResponse<CreateProviderResponse | null> =
      await response.json();

    if (
      !response.ok ||
      !payload.data ||
      (payload.errors && payload.errors.length > 0)
    ) {
      throw new Error(
        payload.errors?.[0] ?? "ثبت تأمین‌کننده ناموفق بود.",
      );
    }

    return payload.data;
  };

  Update = async (
    id: number,
    request: UpdateProviderRequest,
  ): Promise<UpdateProviderResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/Provider/update/${id}`)}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );

    let payload: unknown = null;
    try {
      payload = await response.json();
    } catch {
      throw new Error("ویرایش تأمین‌کننده ناموفق بود.");
    }

    const record =
      payload !== null && typeof payload === "object"
        ? (payload as Record<string, unknown>)
        : null;
    const data = (record?.data ?? record?.Data ?? null) as
      | UpdateProviderResponse
      | null;

    if (!response.ok || !data) {
      throw new Error(
        getApiErrorMessage(payload, "ویرایش تأمین‌کننده ناموفق بود."),
      );
    }

    return {
      providerId: data.providerId ?? id,
      users: (data.users ?? []).map((user) => ({
        id: user.id,
        name: user.name ?? "",
      })),
    };
  };

  GetAll = async (
    request: GetAllProvidersRequest = {},
  ): Promise<GetAllProvidersResponse> => {
    const url = new URL(
      `${backendUrl("/api/Provider/getall")}`,
    );

    if (request.searchQuery != null) {
      url.searchParams.set("SearchQuery", request.searchQuery);
    }
    if (request.isActive != null) {
      url.searchParams.set("IsActive", String(request.isActive));
    }
    if (request.providerType != null) {
      url.searchParams.set("ProviderType", String(request.providerType));
    }
    if (request.pricingPolicy != null) {
      url.searchParams.set("PricingPolicy", String(request.pricingPolicy));
    }
    if (request.page != null) {
      url.searchParams.set("Page", String(request.page));
    }
    if (request.pageSize != null) {
      url.searchParams.set("PageSize", String(request.pageSize));
    }

    const response = await this._http.Fetch(url.toString());
    const payload: ApiResponse<GetAllProvidersResponse> = await response.json();
    return payload.data;
  };

  GetAvailableProviders =
    async (): Promise<GetAvailableProvidersResponse> => {
      const response = await this._http.Fetch(
        `${backendUrl("/api/Provider/getavailableproviders")}`,
      );
      const payload: ApiResponse<
        GetAvailableProvidersResponse | GetAvailableProvidersResponse["providers"]
      > = await response.json();

      if (!response.ok) {
        throw new Error(
          payload.errors?.[0] ??
            "دریافت تأمین‌کننده‌های قابل‌دسترس ناموفق بود.",
        );
      }

      const data = payload.data;
      if (Array.isArray(data)) {
        return { providers: data };
      }

      return {
        providers: data?.providers ?? [],
      };
    };

  Get = async (id: number): Promise<GetProviderResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/Provider/get/${id}`)}`,
    );
    const payload: ApiResponse<GetProviderResponse> = await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        payload.errors?.[0] ?? "دریافت اطلاعات تأمین‌کننده ناموفق بود.",
      );
    }

    return payload.data;
  };

  CreateUsers = async (
    providerId: number,
    request: CreateProviderUsersRequest,
  ): Promise<CreateProviderUsersResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/Provider/createusers/${providerId}`)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    const payload: ApiResponse<CreateProviderUsersResponse> = await response.json();
    return payload.data;
  };

  GetUsers = async (id: number): Promise<GetProviderUsersResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/Provider/getusers/${id}`)}`,
    );
    const payload: ApiResponse<GetProviderUsersResponse> = await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        payload.errors?.[0] ?? "دریافت کاربران تأمین‌کننده ناموفق بود.",
      );
    }

    return {
      users: payload.data.users ?? [],
    };
  };

  Active = async (id: number): Promise<ChangeProviderStatusResponse> => {
    const response = await this._http.Fetch(`${backendUrl(`/api/Provider/active/${id}`)}`, {
      method: "PUT",
    });
    const payload: ApiResponse<ChangeProviderStatusResponse> = await response.json();
    return payload.data;
  };

  DeActive = async (id: number): Promise<ChangeProviderStatusResponse> => {
    const response = await this._http.Fetch(`${backendUrl(`/api/Provider/deactive/${id}`)}`, {
      method: "PUT",
    });
    const payload: ApiResponse<ChangeProviderStatusResponse> = await response.json();
    return payload.data;
  };

  SoftDelete = async (id: number): Promise<SoftDeleteProviderResponse> => {
    const response = await this._http.Fetch(`${backendUrl(`/api/Provider/${id}`)}`, {
      method: "DELETE",
    });
    const payload: ApiResponse<SoftDeleteProviderResponse> = await response.json();
    return payload.data;
  };
}
