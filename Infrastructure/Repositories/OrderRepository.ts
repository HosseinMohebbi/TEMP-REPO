import { ApiResponse } from "@/Application/Repos/Models/ApiResponse";
import { IOrderRepository } from "@/Application/Repos/Order/Interface/IOrderRepository";
import { CreateOrderRequest } from "@/Application/Repos/Order/Models/Requests/CreateOrderRequest";
import { GetAllOrdersRequest } from "@/Application/Repos/Order/Models/Requests/GetAllOrdersRequest";
import { SetOrderPaidRequest } from "@/Application/Repos/Order/Models/Requests/SetOrderPaidRequest";
import { UpdateOrderRequest } from "@/Application/Repos/Order/Models/Requests/UpdateOrderRequest";
import { CancelOrderResponse } from "@/Application/Repos/Order/Models/Responses/CancelOrderResponse";
import { CreateOrderResponse } from "@/Application/Repos/Order/Models/Responses/CreateOrderResponse";
import { GetAllOrdersResponse } from "@/Application/Repos/Order/Models/Responses/GetAllOrdersResponse";
import { SetOrderPaidResponse } from "@/Application/Repos/Order/Models/Responses/SetOrderPaidResponse";
import { UpdateOrderResponse } from "@/Application/Repos/Order/Models/Responses/UpdateOrderResponse";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { backendUrl } from "@/Infrastructure/Config/backendUrl";

export class OrderRepository implements IOrderRepository {
  constructor(private readonly _http: IHttpMethod) {}

  Create = async (request: CreateOrderRequest): Promise<CreateOrderResponse> => {
    const response = await this._http.Fetch(backendUrl("/api/Order/create"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(request),
    });
    const payload: ApiResponse<CreateOrderResponse> = await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(payload.errors?.[0] ?? "ایجاد سفارش ناموفق بود.");
    }

    return payload.data;
  };

  Update = async (
    orderId: number,
    request: UpdateOrderRequest,
  ): Promise<UpdateOrderResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/Order/update/${orderId}`),
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    const payload: ApiResponse<UpdateOrderResponse> = await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(payload.errors?.[0] ?? "ویرایش سفارش ناموفق بود.");
    }

    return payload.data;
  };

  Cancel = async (orderId: number): Promise<CancelOrderResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/Order/cancel/${orderId}`),
      { method: "POST" },
    );
    const payload: ApiResponse<CancelOrderResponse> = await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(payload.errors?.[0] ?? "لغو سفارش ناموفق بود.");
    }

    return payload.data;
  };

  SetPaid = async (
    request: SetOrderPaidRequest,
  ): Promise<SetOrderPaidResponse> => {
    const response = await this._http.Fetch(backendUrl("/api/Order/setpaid"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(request),
    });
    const payload: ApiResponse<SetOrderPaidResponse> = await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(payload.errors?.[0] ?? "ثبت پرداخت سفارش ناموفق بود.");
    }

    return payload.data;
  };

  GetAll = async (
    request: GetAllOrdersRequest = {},
  ): Promise<GetAllOrdersResponse> => {
    const url = new URL(backendUrl("/api/Order/getall"));

    if (request.status != null) {
      url.searchParams.set("Status", String(request.status));
    }
    if (request.page != null) {
      url.searchParams.set("Page", String(request.page));
    }
    if (request.pageCount != null) {
      url.searchParams.set("PageCount", String(request.pageCount));
    }

    const response = await this._http.Fetch(url.toString());
    const payload: ApiResponse<GetAllOrdersResponse> = await response.json();

    if (!response.ok) {
      throw new Error(payload.errors?.[0] ?? "دریافت لیست سفارش‌ها ناموفق بود.");
    }

    return (
      payload.data ?? {
        orders: [],
        page: request.page ?? 1,
        pageCount: request.pageCount ?? 10,
        totalCount: 0,
      }
    );
  };
}