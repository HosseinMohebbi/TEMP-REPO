import { ApiResponse } from "@/Application/Repos/Models/ApiResponse";
import { IUserRepository } from "@/Application/Repos/User/Interface/IUserRepository";
import { CreateUserRequest } from "@/Application/Repos/User/Models/Requests/CreateUserRequest";
import { GetAllUsersRequest } from "@/Application/Repos/User/Models/Requests/GetAllUsersRequest";
import { UpdateUserRequest } from "@/Application/Repos/User/Models/Requests/UpdateUserRequest";
import { CreateUserResponse } from "@/Application/Repos/User/Models/Responses/CreateUserResponse";
import { GetAllUsersResponse } from "@/Application/Repos/User/Models/Responses/GetAllUsersResponse";
import { GetUserResponse } from "@/Application/Repos/User/Models/Responses/GetUserResponse";
import { SoftDeleteUserResponse } from "@/Application/Repos/User/Models/Responses/SoftDeleteUserResponse";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { backendUrl } from "@/Infrastructure/Config/backendUrl";

export class UserRepository implements IUserRepository {
  constructor(private readonly _http: IHttpMethod) {}

  CreateUser = async (
    request: CreateUserRequest,
  ): Promise<CreateUserResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl("/api/User/createuser")}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(request),
      },
    );
    const payload: ApiResponse<CreateUserResponse> = await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(payload.errors?.[0] ?? "ایجاد کاربر ناموفق بود.");
    }

    return payload.data;
  };

  GetAll = async (
    request: GetAllUsersRequest = {},
  ): Promise<GetAllUsersResponse> => {
    const url = new URL(backendUrl("/api/User/getall"));

    if (request.searchQuery != null) {
      url.searchParams.set("SearchQuery", request.searchQuery);
    }
    if (request.isActive != null) {
      url.searchParams.set("IsActive", String(request.isActive));
    }
    if (request.page != null) {
      url.searchParams.set("Page", String(request.page));
    }
    if (request.pageSize != null) {
      url.searchParams.set("PageSize", String(request.pageSize));
    }

    const response = await this._http.Fetch(url.toString());
    const payload: ApiResponse<GetAllUsersResponse> = await response.json();

    return (
      payload.data ?? {
        data: [],
        page: 1,
        totalPages: 1,
        totalCount: 0,
        pageSize: request.pageSize ?? 10,
      }
    );
  };

  GetById = async (id: number): Promise<GetUserResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/User/get/${id}`)}`,
    );
    const payload: ApiResponse<GetUserResponse> = await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(payload.errors?.[0] ?? "کاربر یافت نشد.");
    }

    return payload.data;
  };

  Update = async (id: number, request: UpdateUserRequest): Promise<void> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/User/update/${id}`)}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(request),
      },
    );
    const payload: ApiResponse<unknown> = await response.json();

    if (!response.ok) {
      throw new Error(payload.errors?.[0] ?? "ویرایش کاربر ناموفق بود.");
    }
  };

  Activate = async (id: number): Promise<void> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/User/active/${id}`)}`,
      {
        method: "PUT",
      },
    );
    const payload: ApiResponse<unknown> = await response.json();

    if (!response.ok) {
      throw new Error(payload.errors?.[0] ?? "فعال‌سازی کاربر ناموفق بود.");
    }
  };

  Deactivate = async (id: number): Promise<void> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/User/deactive/${id}`)}`,
      {
        method: "PUT",
      },
    );
    const payload: ApiResponse<unknown> = await response.json();

    if (!response.ok) {
      throw new Error(payload.errors?.[0] ?? "غیرفعال‌سازی کاربر ناموفق بود.");
    }
  };

  SoftDelete = async (id: number): Promise<SoftDeleteUserResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/User/${id}`)}`,
      { method: "DELETE" },
    );
    const payload: ApiResponse<SoftDeleteUserResponse> = await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(payload.errors?.[0] ?? "حذف نرم کاربر ناموفق بود.");
    }

    return payload.data;
  };
}
