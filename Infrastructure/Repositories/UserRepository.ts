import type { IHttp } from "@/Application/Http/Interfaces/IHttp";
import type {
  CreateUserRequest,
  GetAllUsersRequest,
  IUserRepository,
  UpdateUserRequest,
} from "@/Application/Repos/Interface/IUserRepository";
import type { ApiEnvelope } from "@/Application/Repos/Models/ApiEnvelope";
import type { CreateUserResponse } from "@/Application/Repos/Models/CreateUserResponse";
import type { GetAllUsersResponse } from "@/Application/Repos/Models/GetAllUsersResponse";
import type { GetUserResponse } from "@/Application/Repos/Models/GetUserResponse";

export class UserRepository implements IUserRepository {
  private readonly _http: IHttp;

  constructor(http: IHttp) {
    this._http = http;
  }

  GetAll = async (
    request: GetAllUsersRequest,
  ): Promise<GetAllUsersResponse> => {
    const response = await this._http.fetch<ApiEnvelope<GetAllUsersResponse>>({
      url: "/User/getall",
      method: "GET",
      query: {
        SearchQuery: request.searchQuery,
        IsActive: request.isActive,
        Page: request.page,
        PageSize: request.pageSize,
      },
    });

    return (
      response.data.data ?? {
        data: [],
        page: 1,
        totalPages: 1,
        totalCount: 0,
        pageSize: request.pageSize ?? 10,
      }
    );
  };

  GetById = async (id: number): Promise<GetUserResponse> => {
    const response = await this._http.fetch<ApiEnvelope<GetUserResponse>>({
      url: `/User/get/${id}`,
      method: "GET",
    });

    if (!response.data.data) {
      throw new Error(response.data.errors?.[0] ?? "کاربر یافت نشد.");
    }

    return response.data.data;
  };

  Create = async (request: CreateUserRequest): Promise<CreateUserResponse> => {
    const response = await this._http.fetch<ApiEnvelope<CreateUserResponse>>({
      url: "/User/createuser",
      method: "POST",
      body: {
        userName: request.userName,
        firstName: request.firstName,
        lastName: request.lastName,
        nationalId: request.nationalId,
        phoneNumber: request.phoneNumber,
        email: request.email,
      },
    });

    if (!response.ok || !response.data.data) {
      throw new Error(response.data.errors?.[0] ?? "ایجاد کاربر ناموفق بود.");
    }

    return response.data.data;
  };

  Update = async (request: UpdateUserRequest): Promise<void> => {
    const response = await this._http.fetch<ApiEnvelope<unknown>>({
      url: `/User/update/${request.id}`,
      method: "PUT",
      body: {
        name: request.name,
        lastName: request.lastName,
        phoneNumber: request.phoneNumber,
        userName: request.userName,
        nationalId: request.nationalId,
        email: request.email,
      },
    });

    if (!response.ok) {
      throw new Error(response.data.errors?.[0] ?? "ویرایش کاربر ناموفق بود.");
    }
  };

  Activate = async (id: number): Promise<void> => {
    const response = await this._http.fetch<ApiEnvelope<unknown>>({
      url: `/User/active/${id}`,
      method: "PUT",
    });

    if (!response.ok) {
      throw new Error(response.data.errors?.[0] ?? "فعال‌سازی کاربر ناموفق بود.");
    }
  };

  Deactivate = async (id: number): Promise<void> => {
    const response = await this._http.fetch<ApiEnvelope<unknown>>({
      url: `/User/deactive/${id}`,
      method: "PUT",
    });

    if (!response.ok) {
      throw new Error(
        response.data.errors?.[0] ?? "غیرفعال‌سازی کاربر ناموفق بود.",
      );
    }
  };
}
