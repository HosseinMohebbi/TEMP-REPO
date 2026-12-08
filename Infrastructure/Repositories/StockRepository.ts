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
import { AddProductToStockOutboundRequest } from "@/Application/Repos/Stock/Models/Requests/AddProductToStockOutboundRequest";
import { CheckProductWithBarcodeRequest } from "@/Application/Repos/Stock/Models/Requests/CheckProductWithBarcodeRequest";
import { ConfirmStockOutboundRequest } from "@/Application/Repos/Stock/Models/Requests/ConfirmStockOutboundRequest";
import { CreateStockReceiptRequest } from "@/Application/Repos/Stock/Models/Requests/CreateStockReceiptRequest";
import { GetOrderItemsListForStockOutboundingRequest } from "@/Application/Repos/Stock/Models/Requests/GetOrderItemsListForStockOutboundingRequest";
import { GetOrderOutboundItemsRequest } from "@/Application/Repos/Stock/Models/Requests/GetOrderOutboundItemsRequest";
import { AddProductToStockOutboundResponse } from "@/Application/Repos/Stock/Models/Responses/AddProductToStockOutboundResponse";
import { CheckProductWithBarcodeResponse } from "@/Application/Repos/Stock/Models/Responses/CheckProductWithBarcodeResponse";
import { ConfirmStockOutboundResponse } from "@/Application/Repos/Stock/Models/Responses/ConfirmStockOutboundResponse";
import { CreateStockReceiptResponse } from "@/Application/Repos/Stock/Models/Responses/CreateStockReceiptResponse";
import { GetOrderItemsListForStockOutboundingResponse } from "@/Application/Repos/Stock/Models/Responses/GetOrderItemsListForStockOutboundingResponse";
import { GetOrderOutboundItemsResponse } from "@/Application/Repos/Stock/Models/Responses/GetOrderOutboundItemsResponse";
import { GetProductsListForReceiptResponse } from "@/Application/Repos/Stock/Models/Responses/GetProductsListForReceiptResponse";
import { GetStockReceiptResponse } from "@/Application/Repos/Stock/Models/Responses/GetStockReceiptResponse";
import { RevokeStockReceiptResponse } from "@/Application/Repos/Stock/Models/Responses/RevokeStockReceiptResponse";
import { SoftDeleteStockOutboundItemResponse } from "@/Application/Repos/Stock/Models/Responses/SoftDeleteStockOutboundItemResponse";
import { GetProductAllStocksAndPositionsResponse } from "@/Application/Repos/Stock/Models/Responses/GetProductAllStocksAndPositionsResponse";
import { GetProductSizesAndColorsStoragePositionRequest } from "@/Application/Repos/Stock/Models/Requests/GetProductSizesAndColorsStoragePositionRequest";
import { GetStockInboundHistoryRequest } from "@/Application/Repos/Stock/Models/Requests/GetStockInboundHistoryRequest";
import { GetInventoryStatusesResponse } from "@/Application/Repos/Stock/Models/Responses/GetInventoryStatusesResponse";
import { GetProductSizesAndColorsStoragePositionResponse } from "@/Application/Repos/Stock/Models/Responses/GetProductSizesAndColorsStoragePositionResponse";
import { GetStockInboundHistoryResponse } from "@/Application/Repos/Stock/Models/Responses/GetStockInboundHistoryResponse";
import { ApproveStockOutboundResponse } from "@/Application/Repos/Stock/Models/Responses/ApproveStockOutboundResponse";
import { GetOutboundReceiptResponse } from "@/Application/Repos/Stock/Models/Responses/GetOutboundReceiptResponse";
import { GetStockOutboundStatusResponse } from "@/Application/Repos/Stock/Models/Responses/GetStockOutboundStatusResponse";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { getApiErrorMessage } from "@/Application/utils/getApiErrorMessage";
import { backendUrl } from "@/Infrastructure/Config/backendUrl";

export class StockRepository implements IStockRepository {
  constructor(private readonly _http: IHttpMethod) {}

  Create = async (
    request: CreateStockRequest,
  ): Promise<CreateStockResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl("/api/Stock/create")}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );

    let payload: unknown = null;
    try {
      payload = await response.json();
    } catch {
      throw new Error("ثبت انبار ناموفق بود.");
    }

    const record =
      payload !== null && typeof payload === "object"
        ? (payload as Record<string, unknown>)
        : null;
    const data = (record?.data ?? record?.Data ?? null) as
      | CreateStockResponse
      | null;

    if (!response.ok || !data) {
      throw new Error(getApiErrorMessage(payload, "ثبت انبار ناموفق بود."));
    }

    return data;
  };

  GetAll = async (
    request: GetAllStocksRequest = {},
  ): Promise<GetAllStocksResponse> => {
    const page = request.page ?? 1;
    const pageCount = request.pageCount ?? 10;
    const url = new URL(`${backendUrl("/api/Stock/getall")}`);

    if (request.searchQuery != null) {
      url.searchParams.set("SearchQuery", request.searchQuery);
    }
    url.searchParams.set("Page", String(page));
    url.searchParams.set("PageCount", String(pageCount));

    const response = await this._http.Fetch(url.toString());
    const payload: ApiResponse<GetAllStocksResponse> = await response.json();
    return (
      payload.data ?? {
        stocks: [],
        page,
        pageCount: 1,
        totalCount: 0,
      }
    );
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
    const payload: ApiResponse<CreateStockKeeperResponse> =
      await response.json();

    if (!response.ok || payload.data == null) {
      throw new Error(
        payload.errors?.[0] ??
          "ثبت انباردار ناموفق بود. ممکن است این کاربر از قبل به انبار اختصاص داده شده باشد.",
      );
    }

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
    const payload: ApiResponse<UpdateStockKeeperResponse> =
      await response.json();

    if (!response.ok || payload.data == null) {
      throw new Error(
        payload.errors?.[0] ?? "ویرایش انباردار ناموفق بود.",
      );
    }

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

    if (!response.ok || payload.data == null) {
      throw new Error(
        payload.errors?.[0] ?? "حذف انباردار ناموفق بود.",
      );
    }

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
    let payload: unknown = null;
    try {
      payload = await response.json();
    } catch {
      throw new Error("ثبت موقعیت انبارش ناموفق بود.");
    }

    const record =
      payload !== null && typeof payload === "object"
        ? (payload as Record<string, unknown>)
        : null;
    const data = (record?.data ?? record?.Data ?? null) as
      | CreateStockStoragePositionResponse
      | null;

    if (!response.ok || !data) {
      throw new Error(
        getApiErrorMessage(payload, "ثبت موقعیت انبارش ناموفق بود."),
      );
    }

    return data;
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
    let payload: unknown = null;
    try {
      payload = await response.json();
    } catch {
      throw new Error("ویرایش موقعیت انبارش ناموفق بود.");
    }

    if (!response.ok) {
      throw new Error(
        getApiErrorMessage(payload, "ویرایش موقعیت انبارش ناموفق بود."),
      );
    }

    const record =
      payload !== null && typeof payload === "object"
        ? (payload as Record<string, unknown>)
        : null;

    return (record?.data ??
      record?.Data ??
      {}) as UpdateStockStoragePositionResponse;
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

    let payload: unknown = null;
    try {
      payload = await response.json();
    } catch {
      throw new Error("حذف موقعیت انبارش ناموفق بود.");
    }

    if (!response.ok) {
      throw new Error(
        getApiErrorMessage(payload, "حذف موقعیت انبارش ناموفق بود."),
      );
    }

    const record =
      payload !== null && typeof payload === "object"
        ? (payload as Record<string, unknown>)
        : null;

    return (record?.data ??
      record?.Data ??
      {}) as SoftDeleteStoragePositionResponse;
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

    const apiError = payload.errors?.find(
      (error) => typeof error === "string" && error.trim().length > 0,
    );

    if (!response.ok || payload.data == null) {
      throw new Error(apiError ?? "ثبت رسید انبار ناموفق بود.");
    }

    return payload.data;
  };

  GetProductsListForReceipt =
    async (): Promise<GetProductsListForReceiptResponse> => {
      const response = await this._http.Fetch(
        `${backendUrl("/api/Stock/getproductslistforreceipt")}`,
      );
      const payload: ApiResponse<GetProductsListForReceiptResponse> =
        await response.json();

      if (!response.ok || !payload.data) {
        throw new Error(
          payload.errors?.[0] ?? "دریافت لیست کالاهای رسید ناموفق بود.",
        );
      }

      return payload.data;
    };

  GetReceipt = async (
    receiptId: number,
  ): Promise<GetStockReceiptResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/Stock/getreceipt/${receiptId}`),
    );
    const payload: ApiResponse<GetStockReceiptResponse> = await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        payload.errors?.[0] ?? "دریافت جزئیات رسید انبار ناموفق بود.",
      );
    }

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
        body: JSON.stringify({
          barcodeCode: request.barcodeCode,
          receiptId: request.receiptId,
          count: request.count,
          storagePositionId: request.storagePositionId,
        }),
      },
    );

    let payload: unknown = null;
    try {
      payload = await response.json();
    } catch {
      throw new Error("بررسی محصول با بارکد ناموفق بود.");
    }

    const record =
      payload !== null && typeof payload === "object"
        ? (payload as Record<string, unknown>)
        : null;
    const data = (record?.data ?? record?.Data ?? null) as
      | CheckProductWithBarcodeResponse
      | null;

    if (!response.ok || !data) {
      throw new Error(
        getApiErrorMessage(payload, "بررسی محصول با بارکد ناموفق بود."),
      );
    }

    return {
      receiptItemId: data.receiptItemId,
      receiptId: data.receiptId,
      productId: data.productId,
      productName: data.productName ?? "",
      productCode: data.productCode ?? null,
      barcodeCode: data.barcodeCode ?? request.barcodeCode,
      storagePositionId: data.storagePositionId,
      count: data.count,
      isApproved: Boolean(data.isApproved),
      receiptStatus: data.receiptStatus,
    };
  };

  AddProductToOutbound = async (
    request: AddProductToStockOutboundRequest,
  ): Promise<AddProductToStockOutboundResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl("/api/Stock/addproducttooutbound")}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: request.orderId,
          productId: request.productId,
          count: request.count,
          stockId: request.stockId,
          storagePositionId: request.storagePositionId,
          colorId: request.colorId,
          sizeUnitId: request.sizeUnitId,
        }),
      },
    );
    const payload: ApiResponse<AddProductToStockOutboundResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        payload.errors?.[0] ?? "ثبت کالا در خروج انبار ناموفق بود.",
      );
    }

    return payload.data;
  };

  GetOrderItemsForStockOutbounding = async (
    request: GetOrderItemsListForStockOutboundingRequest,
  ): Promise<GetOrderItemsListForStockOutboundingResponse> => {
    const url = new URL(
      `${backendUrl("/api/Stock/getorderitemsforstockoutbounding")}`,
    );
    url.searchParams.set("OrderId", String(request.orderId));

    const response = await this._http.Fetch(url.toString());
    const text = await response.text();
    const parsed: unknown = text ? JSON.parse(text) : null;
    const data = readOrderItemsForStockOutboundingData(parsed);

    if (!response.ok || !data) {
      throw new Error(
        readFirstApiError(parsed) ??
          "دریافت اقلام سفارش برای خروج انبار ناموفق بود.",
      );
    }

    return data;
  };

  GetOrderOutboundItems = async (
    request: GetOrderOutboundItemsRequest,
  ): Promise<GetOrderOutboundItemsResponse> => {
    const url = new URL(`${backendUrl("/api/Stock/getorderoutbounditems")}`);
    url.searchParams.set("OrderId", String(request.orderId));

    const response = await this._http.Fetch(url.toString());
    const text = await response.text();
    const parsed: unknown = text ? JSON.parse(text) : null;
    const data = readOrderOutboundItemsData(parsed);

    if (!response.ok || !data) {
      throw new Error(
        readFirstApiError(parsed) ??
          "دریافت آیتم‌های خروج انبار سفارش ناموفق بود.",
      );
    }

    return data;
  };

  async SoftDeleteOutboundItem(
    stockOutboundItemId: number,
  ): Promise<SoftDeleteStockOutboundItemResponse> {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/Stock/outbounditems/${stockOutboundItemId}`)}`,
      {
        method: "DELETE",
      },
    );
    const text = await response.text();
    const parsed: unknown = text ? JSON.parse(text) : null;
    const data = readSoftDeleteOutboundItemData(parsed);

    if (!response.ok || !data) {
      throw new Error(
        readFirstApiError(parsed) ?? "حذف آیتم خروج انبار ناموفق بود.",
      );
    }

    return data;
  }

  ConfirmOutbound = async (
    request: ConfirmStockOutboundRequest,
  ): Promise<ConfirmStockOutboundResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl("/api/Stock/confirmoutbound")}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    const payload: ApiResponse<ConfirmStockOutboundResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(payload.errors?.[0] ?? "تأیید خروج انبار ناموفق بود.");
    }

    return payload.data;
  };

  GetProductAllStocksAndPositions = async (
    productId: number,
  ): Promise<GetProductAllStocksAndPositionsResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/Stock/getproductallstocksandpositions/${productId}`),
    );
    const payload: ApiResponse<GetProductAllStocksAndPositionsResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        payload.errors?.[0] ?? "دریافت انبارها و موقعیت‌های محصول ناموفق بود.",
      );
    }

    return payload.data;
  };

  GetInboundHistory = async (
    request: GetStockInboundHistoryRequest = {},
  ): Promise<GetStockInboundHistoryResponse> => {
    const url = new URL(backendUrl("/api/Stock/inboundhistory"));

    if (request.stockId != null) {
      url.searchParams.set("StockId", String(request.stockId));
    }
    if (request.productId != null) {
      url.searchParams.set("ProductId", String(request.productId));
    }
    if (request.searchQuery != null && request.searchQuery.trim()) {
      url.searchParams.set("SearchQuery", request.searchQuery.trim());
    }
    if (request.page != null) {
      url.searchParams.set("Page", String(request.page));
    }
    if (request.pageSize != null) {
      url.searchParams.set("PageSize", String(request.pageSize));
    }

    const response = await this._http.Fetch(url.toString());
    const payload: ApiResponse<GetStockInboundHistoryResponse> =
      await response.json();

    if (!response.ok) {
      throw new Error(
        payload.errors?.[0] ?? "دریافت تاریخچه ورود انبار ناموفق بود.",
      );
    }

    return (
      payload.data ?? {
        items: [],
        page: request.page ?? 1,
        pageSize: request.pageSize ?? 10,
        pageCount: 1,
        totalCount: 0,
      }
    );
  };

  GetInventoryStatuses = async (): Promise<GetInventoryStatusesResponse> => {
    const response = await this._http.Fetch(
      backendUrl("/api/Stock/inventorystatuses"),
    );
    const payload: ApiResponse<GetInventoryStatusesResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        payload.errors?.[0] ?? "دریافت وضعیت موجودی انبار ناموفق بود.",
      );
    }

    return {
      totalReceiptCount: payload.data.totalReceiptCount ?? 0,
      totalSendCount: payload.data.totalSendCount ?? 0,
      totalInStockCount: payload.data.totalInStockCount ?? 0,
      totalAvailble: payload.data.totalAvailble ?? 0,
    };
  };

  GetProductSizesAndColorsStoragePositions = async (
    productId: number,
    request: GetProductSizesAndColorsStoragePositionRequest = {},
  ): Promise<GetProductSizesAndColorsStoragePositionResponse> => {
    const url = new URL(
      backendUrl(`/api/Stock/productsizescolorspositions/${productId}`),
    );

    if (request.page != null) {
      url.searchParams.set("Page", String(request.page));
    }
    if (request.pageSize != null) {
      url.searchParams.set("PageSize", String(request.pageSize));
    }

    const response = await this._http.Fetch(url.toString());
    const payload: ApiResponse<GetProductSizesAndColorsStoragePositionResponse> =
      await response.json();

    if (!response.ok) {
      throw new Error(
        payload.errors?.[0] ??
          "دریافت موجودی سایز/رنگ در موقعیت‌های انبار ناموفق بود.",
      );
    }

    return (
      payload.data ?? {
        stocks: [],
        page: request.page ?? 1,
        pageSize: request.pageSize ?? 10,
        pageCount: 1,
        totalCount: 0,
      }
    );
  };

  GetOutboundReceipt = async (
    outboundId: number,
  ): Promise<GetOutboundReceiptResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/Stock/getoutboundreceipt/${outboundId}`),
    );
    const payload: ApiResponse<GetOutboundReceiptResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        payload.errors?.[0] ?? "دریافت رسید خروج انبار ناموفق بود.",
      );
    }

    return payload.data;
  };

  ApproveOutbound = async (
    orderId: number,
  ): Promise<ApproveStockOutboundResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/Stock/approveoutbound/${orderId}`),
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      },
    );
    const payload: ApiResponse<ApproveStockOutboundResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        payload.errors?.[0] ?? "تأیید نهایی خروج انبار ناموفق بود.",
      );
    }

    return payload.data;
  };

  GetStockOutboundStatuses = async (): Promise<
    GetStockOutboundStatusResponse[]
  > => {
    const response = await this._http.Fetch(
      backendUrl("/api/Stock/getstockoutboundstatuses"),
    );
    const payload: ApiResponse<GetStockOutboundStatusResponse[]> =
      await response.json();

    if (!response.ok) {
      throw new Error(
        payload.errors?.[0] ?? "دریافت وضعیت‌های خروج انبار ناموفق بود.",
      );
    }

    return payload.data ?? [];
  };
}

function readOrderItemsForStockOutboundingData(
  value: unknown,
): GetOrderItemsListForStockOutboundingResponse | null {
  if (!isRecord(value) || !isRecord(value.data)) {
    return null;
  }

  const data = value.data;
  const stockOutboundId =
    data.stockOutboundId === null
      ? null
      : isFiniteNumber(data.stockOutboundId)
        ? data.stockOutboundId
        : null;

  if (!Array.isArray(data.items)) {
    return null;
  }

  const items: GetOrderItemsListForStockOutboundingResponse["items"] = [];

  for (const item of data.items) {
    if (!isRecord(item)) {
      return null;
    }

    if (
      !isFiniteNumber(item.id) ||
      !isFiniteNumber(item.productId) ||
      !isString(item.name) ||
      !isString(item.provider) ||
      !isFiniteNumber(item.count) ||
      !isFiniteNumber(item.stockOutboundCount) ||
      !isFiniteNumber(item.remainingCount) ||
      !isBoolean(item.status)
    ) {
      return null;
    }

    items.push({
      id: item.id,
      productId: item.productId,
      name: item.name,
      productCode: isString(item.productCode) ? item.productCode : null,
      provider: item.provider,
      colorId: isFiniteNumber(item.colorId) ? item.colorId : 0,
      colorName: isString(item.colorName) ? item.colorName : "",
      sizeUnitId: isFiniteNumber(item.sizeUnitId) ? item.sizeUnitId : 0,
      sizeName: isString(item.sizeName) ? item.sizeName : "",
      count: item.count,
      stockOutboundCount: item.stockOutboundCount,
      remainingCount: item.remainingCount,
      status: item.status,
    });
  }

  return {
    stockOutboundId,
    items,
  };
}

function readSoftDeleteOutboundItemData(
  value: unknown,
): SoftDeleteStockOutboundItemResponse | null {
  if (!isRecord(value) || !isRecord(value.data)) {
    return null;
  }

  const data = value.data;
  if (!isFiniteNumber(data.stockOutboundItemId)) {
    return null;
  }

  return {
    stockOutboundItemId: data.stockOutboundItemId,
  };
}

function readOrderOutboundItemsData(
  value: unknown,
): GetOrderOutboundItemsResponse | null {
  if (!isRecord(value) || !isRecord(value.data)) {
    return null;
  }

  const data = value.data;
  const stockOutboundId =
    data.stockOutboundId === null
      ? null
      : isFiniteNumber(data.stockOutboundId)
        ? data.stockOutboundId
        : null;

  if (!Array.isArray(data.items)) {
    return null;
  }

  const items: GetOrderOutboundItemsResponse["items"] = [];

  for (const item of data.items) {
    if (!isRecord(item)) {
      return null;
    }

    if (
      !isFiniteNumber(item.id) ||
      !isFiniteNumber(item.productId) ||
      !isString(item.name) ||
      !isString(item.provider) ||
      !isString(item.storagePosition) ||
      !isString(item.stock) ||
      !isFiniteNumber(item.colorId) ||
      !isString(item.colorName) ||
      !isFiniteNumber(item.sizeUnitId) ||
      !isString(item.sizeName) ||
      !isFiniteNumber(item.count)
    ) {
      return null;
    }

    items.push({
      id: item.id,
      productId: item.productId,
      name: item.name,
      productCode: isString(item.productCode) ? item.productCode : null,
      provider: item.provider,
      storagePosition: item.storagePosition,
      stock: item.stock,
      colorId: item.colorId,
      colorName: item.colorName,
      sizeUnitId: item.sizeUnitId,
      sizeName: item.sizeName,
      count: item.count,
    });
  }

  return {
    stockOutboundId,
    items,
  };
}

function readFirstApiError(value: unknown): string | null {
  if (!isRecord(value) || !Array.isArray(value.errors)) {
    return null;
  }

  const first = value.errors[0];
  return isNonEmptyString(first) ? first : null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object";
}

function isString(value: unknown): value is string {
  return typeof value === "string";
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isBoolean(value: unknown): value is boolean {
  return typeof value === "boolean";
}
