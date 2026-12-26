import { ApiResponse } from "@/Application/Repos/Models/ApiResponse";
import { IProductRepository } from "@/Application/Repos/Product/Interface/IProductRepository";
import { CreateProductRequest } from "@/Application/Repos/Product/Models/Requests/CreateProductRequest";
import { GetAllProductsCountAndStoragePositionsRequest } from "@/Application/Repos/Product/Models/Requests/GetAllProductsCountAndStoragePositionsRequest";
import { GetAllProductsRequest } from "@/Application/Repos/Product/Models/Requests/GetAllProductsRequest";
import { GetProductAvailableCountBySizeColorProviderRequest } from "@/Application/Repos/Product/Models/Requests/GetProductAvailableCountBySizeColorProviderRequest";
import { GetProductsPricesRequest } from "@/Application/Repos/Product/Models/Requests/GetProductsPricesRequest";
import { UpdateProductRequest } from "@/Application/Repos/Product/Models/Requests/UpdateProductRequest";
import { CreateProductResponse } from "@/Application/Repos/Product/Models/Responses/CreateProductResponse";
import { GetAllProductsCountAndStoragePositionsResponse } from "@/Application/Repos/Product/Models/Responses/GetAllProductsCountAndStoragePositionsResponse";
import { GetAllProductsResponse } from "@/Application/Repos/Product/Models/Responses/GetAllProductsResponse";
import { GetProductForUpdateResponse } from "@/Application/Repos/Product/Models/Responses/GetProductForUpdateResponse";
import { GetProductResponse } from "@/Application/Repos/Product/Models/Responses/GetProductResponse";
import { UpdateProductResponse } from "@/Application/Repos/Product/Models/Responses/UpdateProductResponse";
import { GetProductAvailableCountBySizeColorProviderResponse } from "@/Application/Repos/Product/Models/Responses/GetProductAvailableCountBySizeColorProviderResponse";
import { GetProductAvailableCountResponse } from "@/Application/Repos/Product/Models/Responses/GetProductAvailableCountResponse";
import { GetProductInventoryResponse } from "@/Application/Repos/Product/Models/Responses/GetProductInventoryResponse";
import { GetProductStockCountResponse } from "@/Application/Repos/Product/Models/Responses/GetProductStockCountResponse";
import { GetProductStockStoragePositionsListResponse } from "@/Application/Repos/Product/Models/Responses/GetProductStockStoragePositionsListResponse";
import { GetProductStocksListResponse } from "@/Application/Repos/Product/Models/Responses/GetProductStocksListResponse";
import { GetProductStoragePositionResponse } from "@/Application/Repos/Product/Models/Responses/GetProductStoragePositionResponse";
import { GetProductAllColorsAndSizesResponse } from "@/Application/Repos/Product/Models/Responses/GetProductAllColorsAndSizesResponse";
import { GetProductForShopResponse } from "@/Application/Repos/Product/Models/Responses/GetProductForShopResponse";
import { GetProductProvidersResponse } from "@/Application/Repos/Product/Models/Responses/GetProductProvidersResponse";
import { GetProductsPricesResponse } from "@/Application/Repos/Product/Models/Responses/GetProductsPricesResponse";
import { GetProductUnitsListResponse } from "@/Application/Repos/Product/Models/Responses/GetProductUnitsListResponse";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { getApiErrorMessage } from "@/Application/utils/getApiErrorMessage";
import { backendUrl } from "@/Infrastructure/Config/backendUrl";

export class ProductRepository implements IProductRepository {
  constructor(private readonly _http: IHttpMethod) {}

  Create = async (
    request: CreateProductRequest,
  ): Promise<CreateProductResponse> => {
    const response = await this._http.Fetch(backendUrl("/api/Product/create"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: request.name,
        mainCategoryId: request.mainCategoryId,
        subCategoryTypeId: request.subCategoryTypeId,
        type: request.type,
        audienceGroup: request.audienceGroup,
        brandId: request.brandId,
        materialId: request.materialId ?? null,
        details: request.details ?? null,
        description: request.description ?? null,
        model: request.model,
        serviceCostCategoryId: request.serviceCostCategoryId,
        productUnit: request.productUnit ?? null,
        imageItems: (request.imageItems ?? []).map((item) => ({
          id: item.id,
          isMain: item.isMain,
        })),
      }),
    });
    const payload: ApiResponse<CreateProductResponse> = await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(payload.errors?.[0] ?? "ایجاد محصول ناموفق بود.");
    }

    return payload.data;
  };

  Update = async (
    id: number,
    request: UpdateProductRequest,
  ): Promise<UpdateProductResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/Product/update/${id}`),
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: request.name,
          mainCategoryId: request.mainCategoryId,
          subCategoryTypeId: request.subCategoryTypeId,
          type: request.type,
          audienceGroup: request.audienceGroup,
          brandId: request.brandId,
          materialId: request.materialId ?? null,
          details: request.details ?? null,
          description: request.description ?? null,
          model: request.model,
          serviceCostCategoryId: request.serviceCostCategoryId,
          productUnit: request.productUnit ?? null,
          imageItems: (request.imageItems ?? []).map((item) => ({
            id: item.id,
            isMain: item.isMain,
          })),
        }),
      },
    );

    let payload: unknown = null;
    try {
      payload = await response.json();
    } catch {
      throw new Error("ویرایش محصول ناموفق بود.");
    }

    const record =
      payload !== null && typeof payload === "object"
        ? (payload as Record<string, unknown>)
        : null;
    const data = (record?.data ?? record?.Data ?? null) as
      | UpdateProductResponse
      | null;

    if (!response.ok || !data) {
      throw new Error(getApiErrorMessage(payload, "ویرایش محصول ناموفق بود."));
    }

    return {
      id: Number(data.id ?? 0),
      productCode: data.productCode ?? null,
      barcodeFileId: Number(data.barcodeFileId ?? 0),
    };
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

  GetForUpdate = async (
    productId: number,
  ): Promise<GetProductForUpdateResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/Product/getforupdate/${productId}`),
    );
    const payload: ApiResponse<GetProductForUpdateResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        payload.errors?.[0] ?? "دریافت اطلاعات ویرایش محصول ناموفق بود.",
      );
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

  async GetAllColorsAndSizes(
    productId: number,
    providerId: number,
  ): Promise<GetProductAllColorsAndSizesResponse> {
    const response = await this._http.Fetch(
      backendUrl(
        `/api/Product/getallcolorsandsizes/${productId}/${providerId}`,
      ),
    );
    const payload: ApiResponse<GetProductAllColorsAndSizesResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        payload.errors?.[0] ?? "دریافت رنگ و سایز محصول ناموفق بود.",
      );
    }

    return {
      productId: payload.data.productId,
      colors: payload.data.colors ?? [],
    };
  }

  GetPrices = async (
    request: GetProductsPricesRequest,
  ): Promise<GetProductsPricesResponse> => {
    const response = await this._http.Fetch(
      backendUrl("/api/Product/getprices"),
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productIds: request.productIds,
        }),
      },
    );
    const payload: ApiResponse<GetProductsPricesResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(payload.errors?.[0] ?? "دریافت قیمت محصولات ناموفق بود.");
    }

    return {
      items: payload.data.items ?? [],
    };
  };

  GetAvailableCountBySizeColorProvider = async (
    request: GetProductAvailableCountBySizeColorProviderRequest,
  ): Promise<GetProductAvailableCountBySizeColorProviderResponse> => {
    const url = new URL(
      backendUrl("/api/Product/getavailablecountbysizecolorprovider"),
    );
    url.searchParams.set("ProductId", String(request.productId));
    url.searchParams.set("ColorId", String(request.colorId));
    url.searchParams.set("SizeUnitId", String(request.sizeUnitId));
    url.searchParams.set("ProviderId", String(request.providerId));

    const response = await this._http.Fetch(url.toString());
    const payload: ApiResponse<GetProductAvailableCountBySizeColorProviderResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        payload.errors?.[0] ??
          "دریافت موجودی بر اساس رنگ، سایز و تأمین‌کننده ناموفق بود.",
      );
    }

    return {
      maxAvailable: payload.data.maxAvailable ?? 0,
    };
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
    if (request.isAvailable != null) {
      url.searchParams.set("IsAvailable", String(request.isAvailable));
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
      if (response.status === 401) {
        throw new Error(
          payload.errors?.[0] ?? "برای دریافت لیست محصولات باید وارد شوید.",
        );
      }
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
    colorId: number,
    sizeUnitId: number,
  ): Promise<GetProductStoragePositionResponse> => {
    const response = await this._http.Fetch(
      backendUrl(
        `/api/Product/getstoragepositions/${productId}/${colorId}/${sizeUnitId}`,
      ),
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
    const scannedCode = productBarcode.trim();
    const response = await this._http.Fetch(
      backendUrl(
        `/api/Product/getstockslist/${encodeURIComponent(scannedCode)}`,
      ),
    );

    let payload: unknown = null;
    try {
      payload = await response.json();
    } catch {
      throw new Error("دریافت لیست انبارهای محصول ناموفق بود.");
    }

    const record =
      payload !== null && typeof payload === "object"
        ? (payload as Record<string, unknown>)
        : null;
    const data = (record?.data ?? record?.Data ?? null) as
      | GetProductStocksListResponse
      | null;

    if (!response.ok || !data) {
      throw new Error(
        getApiErrorMessage(payload, "دریافت لیست انبارهای محصول ناموفق بود."),
      );
    }

    return {
      productId: data.productId,
      productName: data.productName ?? "",
      productCode: data.productCode ?? null,
      stocks: (data.stocks ?? []).map((stock) => ({
        stockId: stock.stockId,
        stockName: stock.stockName ?? "",
        address: stock.address ?? "",
        count: stock.count ?? 0,
      })),
    };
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
        payload.errors?.[0] ?? "دریافت لیست موقعیت‌های انبار محصول ناموفق بود.",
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

  GetUnitsList = async (
    productId: number,
  ): Promise<GetProductUnitsListResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/Product/getunitslist/${productId}`),
    );
    const payload: ApiResponse<GetProductUnitsListResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(payload.errors?.[0] ?? "دریافت واحد محصول ناموفق بود.");
    }

    return payload.data;
  };

  GetAllCountAndStoragePositions = async (
    request: GetAllProductsCountAndStoragePositionsRequest = {},
  ): Promise<GetAllProductsCountAndStoragePositionsResponse> => {
    const url = new URL(
      backendUrl("/api/Product/getallcountandstoragepositions"),
    );

    if (request.pageNumber != null) {
      url.searchParams.set("PageNumber", String(request.pageNumber));
    }
    if (request.pageSize != null) {
      url.searchParams.set("PageSize", String(request.pageSize));
    }
    if (request.searchQuery != null && request.searchQuery.trim()) {
      url.searchParams.set("SearchQuery", request.searchQuery.trim());
    }

    const response = await this._http.Fetch(url.toString());
    const payload: ApiResponse<GetAllProductsCountAndStoragePositionsResponse> =
      await response.json();

    if (!response.ok) {
      throw new Error(
        payload.errors?.[0] ??
          "دریافت لیست موجودی و موقعیت انبار محصولات ناموفق بود.",
      );
    }

    return (
      payload.data ?? {
        products: [],
        pageNumber: request.pageNumber ?? 1,
        pageSize: request.pageSize ?? 10,
        pageCount: 1,
        totalCount: 0,
      }
    );
  };

  GetInventory = async (
    productId: number,
  ): Promise<GetProductInventoryResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/Product/inventory/${productId}`),
    );
    const payload: ApiResponse<Record<string, unknown>> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        payload.errors?.[0] ?? "دریافت جزئیات موجودی محصول ناموفق بود.",
      );
    }

    const data = payload.data;
    const rawVariants = data.variants ?? data.Variants;
    const variants = Array.isArray(rawVariants)
      ? rawVariants.map((item) => {
          const variant = (item ?? {}) as Record<string, unknown>;
          return {
            id: Number(variant.id ?? variant.Id ?? 0),
            colorName: String(variant.colorName ?? variant.ColorName ?? ""),
            sizeName: String(variant.sizeName ?? variant.SizeName ?? ""),
            quantity: Number(variant.quantity ?? variant.Quantity ?? 0),
          };
        })
      : [];

    const sizesRaw = data.sizes ?? data.Sizes;
    const sizes = Array.isArray(sizesRaw)
      ? sizesRaw.map((size) => String(size ?? ""))
      : [];

    return {
      productName: String(data.productName ?? data.ProductName ?? ""),
      categoryName: String(data.categoryName ?? data.CategoryName ?? ""),
      subCategoryName: String(
        data.subCategoryName ?? data.SubCategoryName ?? "",
      ),
      categoryTypeName: String(
        data.categoryTypeName ?? data.CategoryTypeName ?? "",
      ),
      productCode: String(data.productCode ?? data.ProductCode ?? ""),
      productSizeUnit: String(
        data.productSizeUnit ?? data.ProductSizeUnit ?? "",
      ),
      materialName: String(data.materialName ?? data.MaterialName ?? ""),
      sizes,
      variants,
      audienceTypeNAme: String(
        data.audienceTypeNAme ??
          data.AudienceTypeNAme ??
          data.audienceTypeName ??
          "",
      ),
      brandName: String(data.brandName ?? data.BrandName ?? ""),
      costCategoryGroupName: String(
        data.costCategoryGroupName ?? data.CostCategoryGroupName ?? "",
      ),
      description: String(data.description ?? data.Description ?? ""),
      detail: String(data.detail ?? data.Detail ?? ""),
      barcodeFileId: Number(data.barcodeFileId ?? data.BarcodeFileId ?? 0),
      count: Number(data.count ?? data.Count ?? 0),
    };
  };
}
