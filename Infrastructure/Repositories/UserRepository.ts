import { ApiResponse } from "@/Application/Repos/Models/ApiResponse";
import { IUserRepository } from "@/Application/Repos/User/Interface/IUserRepository";
import { CreateUserRequest } from "@/Application/Repos/User/Models/Requests/CreateUserRequest";
import { GetAllUsersRequest } from "@/Application/Repos/User/Models/Requests/GetAllUsersRequest";
import { UpdateUserRequest } from "@/Application/Repos/User/Models/Requests/UpdateUserRequest";
import { ChangeUserStatusResponse } from "@/Application/Repos/User/Models/Responses/ChangeUserStatusResponse";
import { CreateUserResponse } from "@/Application/Repos/User/Models/Responses/CreateUserResponse";
import { GetAllUsersResponse } from "@/Application/Repos/User/Models/Responses/GetAllUsersResponse";
import { GetUserResponse } from "@/Application/Repos/User/Models/Responses/GetUserResponse";
import { HardDeleteUserResponse } from "@/Application/Repos/User/Models/Responses/HardDeleteUserResponse";
import { SoftDeleteUserResponse } from "@/Application/Repos/User/Models/Responses/SoftDeleteUserResponse";
import { UpdateUserResponse } from "@/Application/Repos/User/Models/Responses/UpdateUserResponse";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { getApiErrorMessage } from "@/Application/utils/getApiErrorMessage";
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
        body: JSON.stringify({
          firstName: request.firstName,
          lastName: request.lastName,
          phoneNumber: request.phoneNumber,
          nationalId: request.nationalId,
          userName: request.userName,
        }),
      },
    );

    let payload: unknown = null;
    try {
      payload = await response.json();
    } catch {
      throw new Error(
        response.ok
          ? "پاسخ نامعتبر از سرور دریافت شد."
          : "ایجاد کاربر ناموفق بود.",
      );
    }

    const record =
      payload !== null && typeof payload === "object"
        ? (payload as Record<string, unknown>)
        : null;
    const data = (record?.data ?? record?.Data ?? null) as Record<
      string,
      unknown
    > | null;

    if (!response.ok || !data) {
      throw new Error(getApiErrorMessage(payload, "ایجاد کاربر ناموفق بود."));
    }

    return {
      id: Number(data.id ?? data.Id ?? 0),
      password: String(data.password ?? data.Password ?? ""),
    };
  };

  GetAll = async (
    request: GetAllUsersRequest = {},
  ): Promise<GetAllUsersResponse> => {
    const page = request.page ?? 1;
    const pageSize = request.pageSize ?? 10;
    const url = new URL(backendUrl("/api/User/getall"));

    if (request.searchQuery != null) {
      url.searchParams.set("SearchQuery", request.searchQuery);
    }
    if (request.isActive != null) {
      url.searchParams.set("IsActive", String(request.isActive));
    }
    url.searchParams.set("Page", String(page));
    url.searchParams.set("PageSize", String(pageSize));

    const response = await this._http.Fetch(url.toString());
    const payload = (await response.json()) as Record<string, unknown>;

    if (!response.ok) {
      const errors = payload.errors as string[] | null | undefined;
      throw new Error(errors?.[0] ?? "دریافت لیست کاربران ناموفق بود.");
    }

    const data = (payload.data ?? payload.Data ?? {}) as Record<string, unknown>;
    const rawItems = (data.data ?? data.Data ?? []) as Array<
      Record<string, unknown>
    >;
    const resolvedPageSize = Number(
      data.pageSize ?? data.PageSize ?? pageSize,
    );
    const totalCount = Number(data.totalCount ?? data.TotalCount ?? 0);
    const totalPages = Number(
      data.totalPages ??
        data.TotalPages ??
        data.pageCount ??
        data.PageCount ??
        Math.max(1, Math.ceil(totalCount / Math.max(resolvedPageSize, 1))),
    );

    return {
      data: (Array.isArray(rawItems) ? rawItems : []).map((item) => ({
        id: Number(item.id ?? item.Id ?? 0),
        firstName: String(item.firstName ?? item.FirstName ?? item.name ?? item.Name ?? ""),
        lastName: String(item.lastName ?? item.LastName ?? ""),
        nationalId: String(item.nationalId ?? item.NationalId ?? ""),
        phoneNumber: String(item.phoneNumber ?? item.PhoneNumber ?? ""),
        userName: String(item.userName ?? item.UserName ?? ""),
        isActive: Boolean(item.isActive ?? item.IsActive),
      })),
      page: Number(data.page ?? data.Page ?? page),
      totalPages: Math.max(totalPages, 1),
      totalCount,
      pageSize: resolvedPageSize,
    };
  };

  GetById = async (id: number): Promise<GetUserResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/User/get/${id}`)}`,
    );
    const payload = (await response.json()) as Record<string, unknown>;
    const data = (payload.data ?? payload.Data ?? null) as Record<
      string,
      unknown
    > | null;

    if (!response.ok || !data) {
      throw new Error(
        getApiErrorMessage(payload, "کاربر یافت نشد."),
      );
    }

    return {
      userName: String(data.userName ?? data.UserName ?? ""),
      firstName: String(data.firstName ?? data.FirstName ?? ""),
      lastName: String(data.lastName ?? data.LastName ?? ""),
      phoneNumber: String(data.phoneNumber ?? data.PhoneNumber ?? ""),
      nationalId: String(data.nationalId ?? data.NationalId ?? ""),
      peopleGroupId:
        data.peopleGroupId != null || data.PeopleGroupId != null
          ? Number(data.peopleGroupId ?? data.PeopleGroupId)
          : null,
      peopleGroupName:
        data.peopleGroupName != null || data.PeopleGroupName != null
          ? String(data.peopleGroupName ?? data.PeopleGroupName)
          : null,
    };
  };

  Update = async (
    id: number,
    request: UpdateUserRequest,
  ): Promise<UpdateUserResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/User/update/${id}`)}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: request.name,
          lastName: request.lastName,
          phoneNumber: request.phoneNumber,
          nationalId: request.nationalId,
          userName: request.userName,
        }),
      },
    );
    const payload = (await response.json()) as Record<string, unknown>;
    const data = (payload.data ?? payload.Data ?? null) as Record<
      string,
      unknown
    > | null;

    if (!response.ok || !data) {
      throw new Error(
        getApiErrorMessage(payload, "ویرایش کاربر ناموفق بود."),
      );
    }

    return {
      userId: Number(data.userId ?? data.UserId ?? id),
    };
  };

  Activate = async (id: number): Promise<ChangeUserStatusResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/User/active/${id}`)}`,
      {
        method: "PUT",
      },
    );

    let payload: unknown = null;
    try {
      payload = await response.json();
    } catch {
      throw new Error("فعال‌سازی کاربر ناموفق بود.");
    }

    const record =
      payload !== null && typeof payload === "object"
        ? (payload as Record<string, unknown>)
        : null;
    const data = (record?.data ?? record?.Data ?? null) as
      | ChangeUserStatusResponse
      | null;

    if (!response.ok || !data) {
      throw new Error(
        getApiErrorMessage(payload, "فعال‌سازی کاربر ناموفق بود."),
      );
    }

    return {
      userId: data.userId,
      isActive: Boolean(data.isActive),
    };
  };

  Deactivate = async (id: number): Promise<ChangeUserStatusResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/User/deactive/${id}`)}`,
      {
        method: "PUT",
      },
    );

    let payload: unknown = null;
    try {
      payload = await response.json();
    } catch {
      throw new Error("غیرفعال‌سازی کاربر ناموفق بود.");
    }

    const record =
      payload !== null && typeof payload === "object"
        ? (payload as Record<string, unknown>)
        : null;
    const data = (record?.data ?? record?.Data ?? null) as
      | ChangeUserStatusResponse
      | null;

    if (!response.ok || !data) {
      throw new Error(
        getApiErrorMessage(payload, "غیرفعال‌سازی کاربر ناموفق بود."),
      );
    }

    return {
      userId: data.userId,
      isActive: Boolean(data.isActive),
    };
  };

  SoftDelete = async (id: number): Promise<SoftDeleteUserResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/User/${id}`)}`,
      { method: "DELETE" },
    );
    const payload: ApiResponse<SoftDeleteUserResponse> = await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        getApiErrorMessage(payload, "حذف نرم کاربر ناموفق بود."),
      );
    }

    return payload.data;
  };

  HardDelete = async (id: number): Promise<HardDeleteUserResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/User/harddelete/${id}`)}`,
      { method: "DELETE" },
    );
    let payload: unknown = null;
    try {
      payload = await response.json();
    } catch {
      throw new Error("حذف کامل کاربر ناموفق بود.");
    }

    const record =
      payload !== null && typeof payload === "object"
        ? (payload as Record<string, unknown>)
        : null;
    const data = (record?.data ?? record?.Data ?? null) as
      | HardDeleteUserResponse
      | null;

    if (!data) {
      throw new Error(
        getApiErrorMessage(payload, "حذف کامل کاربر ناموفق بود."),
      );
    }

    return {
      status: Boolean(data.status),
      tableName: data.tableName ?? null,
      constraintName: data.constraintName ?? null,
      message: data.message ?? null,
    };
  };
}
