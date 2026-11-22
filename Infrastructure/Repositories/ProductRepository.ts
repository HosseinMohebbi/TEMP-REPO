import { ApiResponse } from "@/Application/Repos/Models/ApiResponse";
import { IProductRepository } from "@/Application/Repos/Product/Interface/IProductRepository";
import { CreateProductRequest } from "@/Application/Repos/Product/Models/Requests/CreateProductRequest";
import { GetAllProductsRequest } from "@/Application/Repos/Product/Models/Requests/GetAllProductsRequest";
import { CreateProductResponse } from "@/Application/Repos/Product/Models/Responses/CreateProductResponse";
import { GetAllProductsResponse } from "@/Application/Repos/Product/Models/Responses/GetAllProductsResponse";
import { GetProductResponse } from "@/Application/Repos/Product/Models/Responses/GetProductResponse";
import { GetProductAvailableCountResponse } from "@/Application/Repos/Product/Models/Responses/GetProductAvailableCountResponse";
import { GetProductStockCountResponse } from "@/Application/Repos/Product/Models/Responses/GetProductStockCountResponse";
import { GetProductStockStoragePositionsListResponse } from "@/Application/Repos/Product/Models/Responses/GetProductStockStoragePositionsListResponse";
import { GetProductStocksListResponse } from "@/Application/Repos/Product/Models/Responses/GetProductStocksListResponse";
import { GetProductStoragePositionResponse } from "@/Application/Repos/Product/Models/Responses/GetProductStoragePositionResponse";
import { GetProductForShopResponse } from "@/Application/Repos/Product/Models/Responses/GetProductForShopResponse";
import { GetProductProvidersResponse } from "@/Application/Repos/Product/Models/Responses/GetProductProvidersResponse";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { backendUrl } from "@/Infrastructure/Config/backendUrl";

export class ProductRepository implements IProductRepository {
  constructor(private readonly _http: IHttpMethod) {}

  Create = async (
    request: CreateProductRequest,
  ): Promise<CreateProductResponse> => {
    const response = await this._http.Fetch(backendUrl("/api/Product/create"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(request),
    });
    const payload: ApiResponse<CreateProductResponse> = await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(payload.errors?.[0] ?? "ایجاد محصول ناموفق بود.");
    }

    return payload.data;
  };

  GetById = async (productId: number): Promise<GetProductResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/Product/get/${productId}`),
    );
    const payload: ApiResponse<GetProductResponse> = await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(payload.errors?.[0] ?? "دریافت جزئیات محصول ناموفق بود.");
    }

    return payload.data;
  };

  GetForShop = async (
    productId: number,
  ): Promise<GetProductForShopResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/Product/getforshop/${productId}`),
    );
    const payload: ApiResponse<GetProductForShopResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        payload.errors?.[0] ?? "دریافت جزئیات محصول فروشگاه ناموفق بود.",
      );
    }

    return payload.data;
  };

  GetProviders = async (
    productId: number,
  ): Promise<GetProductProvidersResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/Product/getproviders/${productId}`),
    );
    const payload: ApiResponse<GetProductProvidersResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        payload.errors?.[0] ?? "دریافت تأمین‌کنندگان محصول ناموفق بود.",
      );
    }

    return payload.data;
  };

  GetAll = async (
    request: GetAllProductsRequest = {},
  ): Promise<GetAllProductsResponse> => {
    const url = new URL(backendUrl("/api/Product/getall"));

    if (request.productId != null) {
      url.searchParams.set("ProductId", String(request.productId));
    }
    if (request.mainCategoryId != null) {
      url.searchParams.set("MainCategoryId", String(request.mainCategoryId));
    }
    if (request.subCategoryId != null) {
      url.searchParams.set("SubCategoryId", String(request.subCategoryId));
    }
    if (request.serviceCostCategoryId != null) {
      url.searchParams.set(
        "ServiceCostCategoryId",
        String(request.serviceCostCategoryId),
      );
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
    const payload: ApiResponse<GetAllProductsResponse> = await response.json();

    if (!response.ok) {
      throw new Error(payload.errors?.[0] ?? "دریافت لیست محصولات ناموفق بود.");
    }

    return (
      payload.data ?? {
        products: [],
        page: request.page ?? 1,
        pageCount: request.pageCount ?? 10,
        totalCount: 0,
      }
    );
  };

  GetStoragePositions = async (
    productId: number,
  ): Promise<GetProductStoragePositionResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/Product/getstoragepositions/${productId}`),
    );
    const payload: ApiResponse<GetProductStoragePositionResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        payload.errors?.[0] ?? "دریافت موقعیت‌های انبار محصول ناموفق بود.",
      );
    }

    return payload.data;
  };

  GetStocksList = async (
    productBarcode: string,
  ): Promise<GetProductStocksListResponse> => {
    const response = await this._http.Fetch(
      backendUrl(
        `/api/Product/getstockslist/${encodeURIComponent(productBarcode)}`,
      ),
    );
    const payload: ApiResponse<GetProductStocksListResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        payload.errors?.[0] ?? "دریافت لیست انبارهای محصول ناموفق بود.",
      );
    }

    return payload.data;
  };

  GetStockStoragePositionsList = async (
    productId: number,
    stockId: number,
  ): Promise<GetProductStockStoragePositionsListResponse> => {
    const response = await this._http.Fetch(
      backendUrl(
        `/api/Product/getstockstoragepositionslist/${productId}/${stockId}`,
      ),
    );
    const payload: ApiResponse<GetProductStockStoragePositionsListResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        payload.errors?.[0] ??
          "دریافت لیست موقعیت‌های انبار محصول ناموفق بود.",
      );
    }

    return payload.data;
  };

  GetStockCount = async (
    productId: number,
  ): Promise<GetProductStockCountResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/Product/getstockcount/${productId}`),
    );
    const payload: ApiResponse<GetProductStockCountResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(payload.errors?.[0] ?? "دریافت موجودی انبار ناموفق بود.");
    }

    return payload.data;
  };

  GetAvailableCount = async (
    productId: number,
  ): Promise<GetProductAvailableCountResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/Product/getavailablecount/${productId}`),
    );
    const payload: ApiResponse<GetProductAvailableCountResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        payload.errors?.[0] ?? "دریافت موجودی قابل فروش ناموفق بود.",
      );
    }

    return payload.data;
  };
}
