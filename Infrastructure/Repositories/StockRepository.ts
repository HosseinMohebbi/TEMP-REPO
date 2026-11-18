import { ApiResponse } from "@/Application/Repos/Models/ApiResponse";
import { IStockRepository } from "@/Application/Repos/Stock/Interface/IStockRepository";
import { CreateStockKeeperRequest } from "@/Application/Repos/Stock/Models/Requests/CreateStockKeeperRequest";
import { CreateStockRequest } from "@/Application/Repos/Stock/Models/Requests/CreateStockRequest";
import { CreateStockStoragePositionRequest } from "@/Application/Repos/Stock/Models/Requests/CreateStockStoragePositionRequest";
import { GetAllStocksRequest } from "@/Application/Repos/Stock/Models/Requests/GetAllStocksRequest";
import { GetStockKeepersRequest } from "@/Application/Repos/Stock/Models/Requests/GetStockKeepersRequest";
import { UpdateStockKeeperRequest } from "@/Application/Repos/Stock/Models/Requests/UpdateStockKeeperRequest";
import { UpdateStockRequest } from "@/Application/Repos/Stock/Models/Requests/UpdateStockRequest";
import { UpdateStockStoragePositionRequest } from "@/Application/Repos/Stock/Models/Requests/UpdateStockStoragePositionRequest";
import { CreateStockKeeperResponse } from "@/Application/Repos/Stock/Models/Responses/CreateStockKeeperResponse";
import { CreateStockResponse } from "@/Application/Repos/Stock/Models/Responses/CreateStockResponse";
import { CreateStockStoragePositionResponse } from "@/Application/Repos/Stock/Models/Responses/CreateStockStoragePositionResponse";
import { GetAllStocksResponse } from "@/Application/Repos/Stock/Models/Responses/GetAllStocksResponse";
import { GetStockKeepersResponse } from "@/Application/Repos/Stock/Models/Responses/GetStockKeepersResponse";
import { GetStockStoragePositionsResponse } from "@/Application/Repos/Stock/Models/Responses/GetStockStoragePositionsResponse";
import { SoftDeleteStockKeeperResponse } from "@/Application/Repos/Stock/Models/Responses/SoftDeleteStockKeeperResponse";
import { SoftDeleteStockResponse } from "@/Application/Repos/Stock/Models/Responses/SoftDeleteStockResponse";
import { SoftDeleteStoragePositionResponse } from "@/Application/Repos/Stock/Models/Responses/SoftDeleteStoragePositionResponse";
import { UpdateStockKeeperResponse } from "@/Application/Repos/Stock/Models/Responses/UpdateStockKeeperResponse";
import { UpdateStockResponse } from "@/Application/Repos/Stock/Models/Responses/UpdateStockResponse";
import { UpdateStockStoragePositionResponse } from "@/Application/Repos/Stock/Models/Responses/UpdateStockStoragePositionResponse";
import { CheckProductWithBarcodeRequest } from "@/Application/Repos/Stock/Models/Requests/CheckProductWithBarcodeRequest";
import { CreateStockReceiptRequest } from "@/Application/Repos/Stock/Models/Requests/CreateStockReceiptRequest";
import { CheckProductWithBarcodeResponse } from "@/Application/Repos/Stock/Models/Responses/CheckProductWithBarcodeResponse";
import { CreateStockReceiptResponse } from "@/Application/Repos/Stock/Models/Responses/CreateStockReceiptResponse";
import { RevokeStockReceiptResponse } from "@/Application/Repos/Stock/Models/Responses/RevokeStockReceiptResponse";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { backendUrl } from "@/Infrastructure/Config/backendUrl";

export class StockRepository implements IStockRepository {
  constructor(private readonly _http: IHttpMethod) {}

  Create = async (request: CreateStockRequest): Promise<CreateStockResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl("/api/Stock/create")}`,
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
    const url = new URL(`${backendUrl("/api/Stock/getall")}`);

    if (request.searchQuery != null) {
      url.searchParams.set("SearchQuery", request.searchQuery);
    }
    if (request.page != null) {
      url.searchParams.set("Page", String(request.page));
    }
    if (request.pageCount != null) {
      url.searchParams.set("PageCount", String(request.pageCount));
    }

    const response = await this._http.Fetch(url.toString());
    const payload: ApiResponse<GetAllStocksResponse> = await response.json();
    return payload.data;
  };

  CreateKeeper = async (
    stockId: number,
    request: CreateStockKeeperRequest,
  ): Promise<CreateStockKeeperResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/Stock/${stockId}/keepers`)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    const payload: ApiResponse<CreateStockKeeperResponse> = await response.json();
    return payload.data;
  };

  UpdateKeeper = async (
    stockKeeperId: number,
    request: UpdateStockKeeperRequest,
  ): Promise<UpdateStockKeeperResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/Stock/keepers/${stockKeeperId}`)}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    const payload: ApiResponse<UpdateStockKeeperResponse> = await response.json();
    return payload.data;
  };

  SoftDeleteKeeper = async (
    stockKeeperId: number,
  ): Promise<SoftDeleteStockKeeperResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/Stock/keepers/${stockKeeperId}`)}`,
      {
        method: "DELETE",
      },
    );
    const payload: ApiResponse<SoftDeleteStockKeeperResponse> =
      await response.json();
    return payload.data;
  };

  GetKeepers = async (
    request: GetStockKeepersRequest = {},
  ): Promise<GetStockKeepersResponse> => {
    const url = new URL(`${backendUrl("/api/Stock/keepers/getall")}`);

    if (request.stockId != null) {
      url.searchParams.set("StockId", String(request.stockId));
    }
    if (request.searchQuery != null) {
      url.searchParams.set("SearchQuery", request.searchQuery);
    }
    if (request.page != null) {
      url.searchParams.set("Page", String(request.page));
    }
    if (request.pageCount != null) {
      url.searchParams.set("PageCount", String(request.pageCount));
    }

    const response = await this._http.Fetch(url.toString());
    const payload: ApiResponse<GetStockKeepersResponse> = await response.json();
    return payload.data;
  };

  CreateStoragePosition = async (
    stockId: number,
    request: CreateStockStoragePositionRequest,
  ): Promise<CreateStockStoragePositionResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/Stock/${stockId}/storagepositions`)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    const payload: ApiResponse<CreateStockStoragePositionResponse> =
      await response.json();
    return payload.data;
  };

  UpdateStoragePosition = async (
    storagePositionId: number,
    request: UpdateStockStoragePositionRequest,
  ): Promise<UpdateStockStoragePositionResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/Stock/storagepositions/${storagePositionId}`)}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    const payload: ApiResponse<UpdateStockStoragePositionResponse> =
      await response.json();
    return payload.data;
  };

  GetStoragePositions = async (
    stockId: number,
  ): Promise<GetStockStoragePositionsResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/Stock/${stockId}/storagepositions`)}`,
    );
    const payload: ApiResponse<GetStockStoragePositionsResponse> =
      await response.json();
    return payload.data;
  };

  SoftDeleteStoragePosition = async (
    storagePositionId: number,
  ): Promise<SoftDeleteStoragePositionResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/Stock/storagepositions/${storagePositionId}`)}`,
      {
        method: "DELETE",
      },
    );
    const payload: ApiResponse<SoftDeleteStoragePositionResponse> =
      await response.json();
    return payload.data;
  };

  SoftDelete = async (stockId: number): Promise<SoftDeleteStockResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/Stock/${stockId}`)}`,
      {
        method: "DELETE",
      },
    );
    const payload: ApiResponse<SoftDeleteStockResponse> = await response.json();
    return payload.data;
  };

  Update = async (
    stockId: number,
    request: UpdateStockRequest,
  ): Promise<UpdateStockResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/Stock/${stockId}`)}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    const payload: ApiResponse<UpdateStockResponse> = await response.json();
    return payload.data;
  };

  CreateReceipt = async (
    request: CreateStockReceiptRequest,
  ): Promise<CreateStockReceiptResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl("/api/Stock/createreceipt")}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    const payload: ApiResponse<CreateStockReceiptResponse> =
      await response.json();
    return payload.data;
  };

  RevokeReceipt = async (
    receiptId: number,
  ): Promise<RevokeStockReceiptResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/Stock/revokereceipt/${receiptId}`)}`,
      { method: "POST" },
    );
    const payload: ApiResponse<RevokeStockReceiptResponse> =
      await response.json();
    return payload.data;
  };

  CheckProductWithBarcode = async (
    request: CheckProductWithBarcodeRequest,
  ): Promise<CheckProductWithBarcodeResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl("/api/Stock/checkproductwithbarcode")}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    const payload: ApiResponse<CheckProductWithBarcodeResponse> =
      await response.json();
    return payload.data;
  };
}
