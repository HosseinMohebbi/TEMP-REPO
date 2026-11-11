import type { IHttp } from "@/Application/Http/Interfaces/IHttp";
import type {
  CreateStockManagerRequest,
  CreateStockRequest,
  CreateStockStoragePositionRequest,
  GetAllStocksRequest,
  IStockRepository,
  UpdateStockManagerRequest,
  UpdateStockRequest,
  UpdateStockStoragePositionRequest,
} from "@/Application/Repos/Interface/IStockRepository";
import type { ApiEnvelope } from "@/Application/Repos/Models/ApiEnvelope";
import type { CreateStockManagerResponse } from "@/Application/Repos/Models/CreateStockManagerResponse";
import type { CreateStockResponse } from "@/Application/Repos/Models/CreateStockResponse";
import type { CreateStockStoragePositionResponse } from "@/Application/Repos/Models/CreateStockStoragePositionResponse";
import type { GetAllStocksResponse } from "@/Application/Repos/Models/GetAllStocksResponse";
import type { GetStockManagersResponse } from "@/Application/Repos/Models/GetStockManagersResponse";
import type { GetStockStoragePositionsResponse } from "@/Application/Repos/Models/GetStockStoragePositionsResponse";
import type { SoftDeleteStockManagerResponse } from "@/Application/Repos/Models/SoftDeleteStockManagerResponse";
import type { SoftDeleteStockResponse } from "@/Application/Repos/Models/SoftDeleteStockResponse";
import type { SoftDeleteStoragePositionResponse } from "@/Application/Repos/Models/SoftDeleteStoragePositionResponse";
import type { UpdateStockManagerResponse } from "@/Application/Repos/Models/UpdateStockManagerResponse";
import type { UpdateStockResponse } from "@/Application/Repos/Models/UpdateStockResponse";
import type { UpdateStockStoragePositionResponse } from "@/Application/Repos/Models/UpdateStockStoragePositionResponse";

export class StockRepository implements IStockRepository {
  private readonly _http: IHttp;

  constructor(http: IHttp) {
    this._http = http;
  }

  GetAll = async (
    request: GetAllStocksRequest,
  ): Promise<GetAllStocksResponse> => {
    const response = await this._http.fetch<ApiEnvelope<GetAllStocksResponse>>({
      url: "/Stock/getall",
      method: "GET",
      query: {
        SearchQuery: request.searchQuery,
        Page: request.page,
        PageCount: request.pageCount,
      },
    });

    return (
      response.data.data ?? {
        stocks: [],
        page: 1,
        pageCount: 0,
        totalCount: 0,
      }
    );
  };

  Create = async (request: CreateStockRequest): Promise<CreateStockResponse> => {
    const response = await this._http.fetch<ApiEnvelope<CreateStockResponse>>({
      url: "/Stock/create",
      method: "POST",
      body: {
        name: request.name,
        address: request.address,
      },
    });

    if (!response.ok || !response.data.data) {
      throw new Error(response.data.errors?.[0] ?? "ثبت انبار ناموفق بود.");
    }

    return response.data.data;
  };

  Update = async (request: UpdateStockRequest): Promise<UpdateStockResponse> => {
    const response = await this._http.fetch<ApiEnvelope<UpdateStockResponse>>({
      url: `/Stock/${request.stockId}`,
      method: "PUT",
      body: {
        name: request.name,
        address: request.address,
      },
    });

    if (!response.ok || !response.data.data) {
      throw new Error(response.data.errors?.[0] ?? "ویرایش انبار ناموفق بود.");
    }

    return response.data.data;
  };

  SoftDelete = async (stockId: number): Promise<SoftDeleteStockResponse> => {
    const response = await this._http.fetch<
      ApiEnvelope<SoftDeleteStockResponse>
    >({
      url: `/Stock/${stockId}`,
      method: "DELETE",
    });

    if (!response.ok || !response.data.data) {
      throw new Error(response.data.errors?.[0] ?? "حذف انبار ناموفق بود.");
    }

    return response.data.data;
  };

  GetStoragePositions = async (
    stockId: number,
  ): Promise<GetStockStoragePositionsResponse> => {
    const response = await this._http.fetch<
      ApiEnvelope<GetStockStoragePositionsResponse>
    >({
      url: `/Stock/${stockId}/storagepositions`,
      method: "GET",
    });

    if (!response.ok) {
      throw new Error(
        response.data.errors?.[0] ?? "بارگذاری موقعیت‌های انبارش ناموفق بود.",
      );
    }

    return (
      response.data.data ?? {
        storagePositions: [],
      }
    );
  };

  CreateStoragePosition = async (
    request: CreateStockStoragePositionRequest,
  ): Promise<CreateStockStoragePositionResponse> => {
    const response = await this._http.fetch<
      ApiEnvelope<CreateStockStoragePositionResponse>
    >({
      url: `/Stock/${request.stockId}/storagepositions`,
      method: "POST",
      body: {
        name: request.name,
      },
    });

    if (!response.ok || !response.data.data) {
      throw new Error(
        response.data.errors?.[0] ?? "ثبت موقعیت انبارش ناموفق بود.",
      );
    }

    return response.data.data;
  };

  UpdateStoragePosition = async (
    request: UpdateStockStoragePositionRequest,
  ): Promise<UpdateStockStoragePositionResponse> => {
    const response = await this._http.fetch<
      ApiEnvelope<UpdateStockStoragePositionResponse>
    >({
      url: `/Stock/storagepositions/${request.storagePositionId}`,
      method: "PUT",
      body: {
        name: request.name,
      },
    });

    if (!response.ok || !response.data.data) {
      throw new Error(
        response.data.errors?.[0] ?? "ویرایش موقعیت انبارش ناموفق بود.",
      );
    }

    return response.data.data;
  };

  SoftDeleteStoragePosition = async (
    storagePositionId: number,
  ): Promise<SoftDeleteStoragePositionResponse> => {
    const response = await this._http.fetch<
      ApiEnvelope<SoftDeleteStoragePositionResponse>
    >({
      url: `/Stock/storagepositions/${storagePositionId}`,
      method: "DELETE",
    });

    if (!response.ok || !response.data.data) {
      throw new Error(
        response.data.errors?.[0] ?? "حذف موقعیت انبارش ناموفق بود.",
      );
    }

    return response.data.data;
  };

  GetManagers = async (stockId: number): Promise<GetStockManagersResponse> => {
    const response = await this._http.fetch<
      ApiEnvelope<GetStockManagersResponse>
    >({
      url: `/Stock/${stockId}/managers`,
      method: "GET",
    });

    if (!response.ok) {
      throw new Error(
        response.data.errors?.[0] ?? "بارگذاری سوابق مدیران انبار ناموفق بود.",
      );
    }

    return (
      response.data.data ?? {
        managers: [],
      }
    );
  };

  CreateManager = async (
    request: CreateStockManagerRequest,
  ): Promise<CreateStockManagerResponse> => {
    const response = await this._http.fetch<
      ApiEnvelope<CreateStockManagerResponse>
    >({
      url: `/Stock/${request.stockId}/managers`,
      method: "POST",
      body: {
        userId: request.userId,
        startAt: request.startAt,
        endAt: request.endAt ?? null,
      },
    });

    if (!response.ok || !response.data.data) {
      throw new Error(
        response.data.errors?.[0] ?? "ثبت مدیر انبار ناموفق بود.",
      );
    }

    return response.data.data;
  };

  UpdateManager = async (
    request: UpdateStockManagerRequest,
  ): Promise<UpdateStockManagerResponse> => {
    const response = await this._http.fetch<
      ApiEnvelope<UpdateStockManagerResponse>
    >({
      url: `/Stock/managers/${request.stockManagerId}`,
      method: "PUT",
      body: {
        startAt: request.startAt,
        endAt: request.endAt ?? null,
      },
    });

    if (!response.ok || !response.data.data) {
      throw new Error(
        response.data.errors?.[0] ?? "ویرایش مدیر انبار ناموفق بود.",
      );
    }

    return response.data.data;
  };

  SoftDeleteManager = async (
    stockManagerId: number,
  ): Promise<SoftDeleteStockManagerResponse> => {
    const response = await this._http.fetch<
      ApiEnvelope<SoftDeleteStockManagerResponse>
    >({
      url: `/Stock/managers/${stockManagerId}`,
      method: "DELETE",
    });

    if (!response.ok || !response.data.data) {
      throw new Error(
        response.data.errors?.[0] ?? "حذف مدیر انبار ناموفق بود.",
      );
    }

    return response.data.data;
  };
}
