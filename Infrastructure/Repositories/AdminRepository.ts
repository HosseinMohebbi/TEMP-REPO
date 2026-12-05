import { IAdminRepository } from "@/Application/Repos/Admin/Interface/IAdminRepository";
import { ApproveProductRequest } from "@/Application/Repos/Admin/Models/Requests/ApproveProductRequest";
import { ChangePasswordRequest } from "@/Application/Repos/Admin/Models/Requests/ChangePasswordRequest";
import { GetAllProductsRequest } from "@/Application/Repos/Admin/Models/Requests/GetAllProductsRequest";
import { ApproveProductResponse } from "@/Application/Repos/Admin/Models/Responses/ApproveProductResponse";
import { ChangePasswordResponse } from "@/Application/Repos/Admin/Models/Responses/ChangePasswordResponse";
import { GetAllProductsResponse } from "@/Application/Repos/Admin/Models/Responses/GetAllProductsResponse";
import { GetProductsStatusesResponse } from "@/Application/Repos/Admin/Models/Responses/GetProductsStatusesResponse";
import { RejectProductResponse } from "@/Application/Repos/Admin/Models/Responses/RejectProductResponse";
import { SendForReviewProductResponse } from "@/Application/Repos/Admin/Models/Responses/SendForReviewProductResponse";
import { ChangeOrderStatusResponse } from "@/Application/Repos/Admin/Models/Responses/ChangeOrderStatusResponse";
import { ApiResponse } from "@/Application/Repos/Models/ApiResponse";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { getApiErrorMessage } from "@/Application/utils/getApiErrorMessage";
import { backendUrl } from "@/Infrastructure/Config/backendUrl";

export class AdminRepository implements IAdminRepository {
  constructor(private readonly _http: IHttpMethod) {}

  GetAllProducts = async (
    request: GetAllProductsRequest = {},
  ): Promise<GetAllProductsResponse> => {
    const url = new URL(backendUrl("/api/admin/getallproduct"));

    if (request.productId != null) {
      url.searchParams.set("ProductId", String(request.productId));
    }
    if (request.status != null) {
      url.searchParams.set("Status", String(request.status));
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

  GetProductsStatuses = async (): Promise<GetProductsStatusesResponse> => {
    const response = await this._http.Fetch(
      backendUrl("/api/admin/getproductsstatuses"),
    );
    const payload: ApiResponse<GetProductsStatusesResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        getApiErrorMessage(payload, "دریافت آمار وضعیت محصولات ناموفق بود."),
      );
    }

    return {
      totalProductsCount: Number(payload.data.totalProductsCount ?? 0),
      publishedProductsCount: Number(payload.data.publishedProductsCount ?? 0),
      pendingProductsCount: Number(payload.data.pendingProductsCount ?? 0),
      mainCategoriesCount: Number(payload.data.mainCategoriesCount ?? 0),
    };
  };

  ApproveProduct = async (
    id: number,
    request: ApproveProductRequest,
  ): Promise<ApproveProductResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/admin/approveproduct/${id}`),
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ourPrice: request.ourPrice,
          realPrice: request.realPrice,
        }),
      },
    );
    const payload: ApiResponse<ApproveProductResponse> = await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(payload.errors?.[0] ?? "تأیید محصول ناموفق بود.");
    }

    return payload.data;
  };

  RejectProduct = async (id: number): Promise<RejectProductResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/admin/rejectproduct/${id}`),
      { method: "PUT" },
    );
    const payload: ApiResponse<RejectProductResponse> = await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(payload.errors?.[0] ?? "رد محصول ناموفق بود.");
    }

    return payload.data;
  };

  SendForReviewProduct = async (
    id: number,
  ): Promise<SendForReviewProductResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/admin/sendforreviewproduct/${id}`),
      { method: "PUT" },
    );
    const payload: ApiResponse<SendForReviewProductResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        payload.errors?.[0] ?? "ارسال محصول برای اصلاح ناموفق بود.",
      );
    }

    return payload.data;
  };

  ApproveOrder = async (orderId: number): Promise<ChangeOrderStatusResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/admin/approveorder/${orderId}`),
      { method: "PUT" },
    );
    const payload: ApiResponse<ChangeOrderStatusResponse> = await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(payload.errors?.[0] ?? "تأیید سفارش ناموفق بود.");
    }

    return payload.data;
  };

  RejectOrder = async (orderId: number): Promise<ChangeOrderStatusResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/admin/rejectorder/${orderId}`),
      { method: "PUT" },
    );
    const payload: ApiResponse<ChangeOrderStatusResponse> = await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(payload.errors?.[0] ?? "رد سفارش ناموفق بود.");
    }

    return payload.data;
  };

  ChangePassword = async (
    userId: number,
    request: ChangePasswordRequest,
  ): Promise<ChangePasswordResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/admin/changepassword/${userId}`),
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          password: request.password,
        }),
      },
    );
    const payload: ApiResponse<ChangePasswordResponse | null> =
      await response.json();

    if (!response.ok || (payload.errors && payload.errors.length > 0)) {
      throw new Error(
        payload.errors?.[0] ?? "تغییر رمز عبور کاربر ناموفق بود.",
      );
    }

    return {
      userId: payload.data?.userId ?? userId,
    };
  };
}
