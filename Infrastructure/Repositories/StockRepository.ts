import { ApiResponse } from "@/Application/Repos/Models/ApiResponse";
import { IStockRepository } from "@/Application/Repos/Stock/Interface/IStockRepository";
import { CreateStockManagerRequest } from "@/Application/Repos/Stock/Models/Requests/CreateStockManagerRequest";
import { CreateStockRequest } from "@/Application/Repos/Stock/Models/Requests/CreateStockRequest";
import { CreateStockStoragePositionRequest } from "@/Application/Repos/Stock/Models/Requests/CreateStockStoragePositionRequest";
import { GetAllStocksRequest } from "@/Application/Repos/Stock/Models/Requests/GetAllStocksRequest";
import { UpdateStockManagerRequest } from "@/Application/Repos/Stock/Models/Requests/UpdateStockManagerRequest";
import { UpdateStockStoragePositionRequest } from "@/Application/Repos/Stock/Models/Requests/UpdateStockStoragePositionRequest";
import { CreateStockManagerResponse } from "@/Application/Repos/Stock/Models/Responses/CreateStockManagerResponse";
import { CreateStockResponse } from "@/Application/Repos/Stock/Models/Responses/CreateStockResponse";
import { CreateStockStoragePositionResponse } from "@/Application/Repos/Stock/Models/Responses/CreateStockStoragePositionResponse";
import { GetAllStocksResponse } from "@/Application/Repos/Stock/Models/Responses/GetAllStocksResponse";
import { GetStockStoragePositionsResponse } from "@/Application/Repos/Stock/Models/Responses/GetStockStoragePositionsResponse";
import { SoftDeleteStockManagerResponse } from "@/Application/Repos/Stock/Models/Responses/SoftDeleteStockManagerResponse";
import { SoftDeleteStockResponse } from "@/Application/Repos/Stock/Models/Responses/SoftDeleteStockResponse";
import { SoftDeleteStoragePositionResponse } from "@/Application/Repos/Stock/Models/Responses/SoftDeleteStoragePositionResponse";
import { UpdateStockManagerResponse } from "@/Application/Repos/Stock/Models/Responses/UpdateStockManagerResponse";
import { UpdateStockStoragePositionResponse } from "@/Application/Repos/Stock/Models/Responses/UpdateStockStoragePositionResponse";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";

export class StockRepository implements IStockRepository {
  constructor(private readonly _http: IHttpMethod) {}

  Create = async (request: CreateStockRequest): Promise<CreateStockResponse> => {
    const response = await this._http.Fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/Stock/create`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    const payload: ApiResponse<CreateStockResponse> = await response.json();
    return payload.data;
  };

  GetAll = async (
    request: GetAllStocksRequest = {},
  ): Promise<GetAllStocksResponse> => {
    const url = new URL(`${process.env.NEXT_PUBLIC_API_URL}/api/Stock/getall`);

    if (request.searchQuery != null) {
      url.searchParams.set("SearchQuery", request.searchQuery);
    }
    if (request.page != null) {
      url.searchParams.set("Page", String(request.page));
    }
    if (request.pageCount != null) {
      url.searchParams.set("PageCount", String(request.pageCount));
    }

    const response = await this._http.Fetch(
      url.toString(),
    );
    const payload: ApiResponse<GetAllStocksResponse> = await response.json();
    return payload.data;
  };

  CreateManager = async (
    stockId: number,
    request: CreateStockManagerRequest,
  ): Promise<CreateStockManagerResponse> => {
    const response = await this._http.Fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/Stock/${stockId}/managers`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(request),
    });
    const payload: ApiResponse<CreateStockManagerResponse> = await response.json();
    return payload.data;
  };

  UpdateManager = async (
    stockManagerId: number,
    request: UpdateStockManagerRequest,
  ): Promise<UpdateStockManagerResponse> => {
    const response = await this._http.Fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/Stock/managers/${stockManagerId}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    const payload: ApiResponse<UpdateStockManagerResponse> = await response.json();
    return payload.data;
  };

  SoftDeleteManager = async (
    stockManagerId: number,
  ): Promise<SoftDeleteStockManagerResponse> => {
    const response = await this._http.Fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/Stock/managers/${stockManagerId}`,
      {
        method: "DELETE",
      },
    );
    const payload: ApiResponse<SoftDeleteStockManagerResponse> = await response.json();
    return payload.data;
  };

  CreateStoragePosition = async (
    stockId: number,
    request: CreateStockStoragePositionRequest,
  ): Promise<CreateStockStoragePositionResponse> => {
    const response = await this._http.Fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/Stock/${stockId}/storagepositions`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    const payload: ApiResponse<CreateStockStoragePositionResponse> = await response.json();
    return payload.data;
  };

  UpdateStoragePosition = async (
    storagePositionId: number,
    request: UpdateStockStoragePositionRequest,
  ): Promise<UpdateStockStoragePositionResponse> => {
    const response = await this._http.Fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/Stock/storagepositions/${storagePositionId}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    const payload: ApiResponse<UpdateStockStoragePositionResponse> = await response.json();
    return payload.data;
  };

  GetStoragePositions = async (
    stockId: number,
  ): Promise<GetStockStoragePositionsResponse> => {
    const response = await this._http.Fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/Stock/${stockId}/storagepositions`,
    );
    const payload: ApiResponse<GetStockStoragePositionsResponse> = await response.json();
    return payload.data;
  };

  SoftDeleteStoragePosition = async (
    storagePositionId: number,
  ): Promise<SoftDeleteStoragePositionResponse> => {
    const response = await this._http.Fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/Stock/storagepositions/${storagePositionId}`,
      {
        method: "DELETE",
      },
    );
    const payload: ApiResponse<SoftDeleteStoragePositionResponse> = await response.json();
    return payload.data;
  };

  SoftDelete = async (stockId: number): Promise<SoftDeleteStockResponse> => {
    const response = await this._http.Fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/Stock/${stockId}`, {
      method: "DELETE",
    });
    const payload: ApiResponse<SoftDeleteStockResponse> = await response.json();
    return payload.data;
  };
}
