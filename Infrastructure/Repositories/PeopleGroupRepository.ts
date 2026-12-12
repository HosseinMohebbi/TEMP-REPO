import { ApiResponse } from "@/Application/Repos/Models/ApiResponse";
import { IPeopleGroupRepository } from "@/Application/Repos/PeopleGroup/Interface/IPeopleGroupRepository";
import { CreatePeopleGroupRequest } from "@/Application/Repos/PeopleGroup/Models/Requests/CreatePeopleGroupRequest";
import { CreateWalletAllowedCategoriesListRequest } from "@/Application/Repos/PeopleGroup/Models/Requests/CreateWalletAllowedCategoriesListRequest";
import { DepositToPeopleGroupWalletRequest } from "@/Application/Repos/PeopleGroup/Models/Requests/DepositToPeopleGroupWalletRequest";
import { GetAllPeopleGroupsRequest } from "@/Application/Repos/PeopleGroup/Models/Requests/GetAllPeopleGroupsRequest";
import { GetDepositHistoryRequest } from "@/Application/Repos/PeopleGroup/Models/Requests/GetDepositHistoryRequest";
import { GetWithdrawHistoryRequest } from "@/Application/Repos/PeopleGroup/Models/Requests/GetWithdrawHistoryRequest";
import { UpdatePeopleGroupRequest } from "@/Application/Repos/PeopleGroup/Models/Requests/UpdatePeopleGroupRequest";
import { UpdateWalletAllowedCategoriesRequest } from "@/Application/Repos/PeopleGroup/Models/Requests/UpdateWalletAllowedCategoriesRequest";
import { ChangePeopleGroupStatusResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/ChangePeopleGroupStatusResponse";
import { CreatePeopleGroupResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/CreatePeopleGroupResponse";
import { CreatePeopleGroupWalletResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/CreatePeopleGroupWalletResponse";
import { CreateWalletAllowedCategoriesListResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/CreateWalletAllowedCategoriesListResponse";
import { DepositToPeopleGroupWalletResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/DepositToPeopleGroupWalletResponse";
import { GetWalletAllowedCategoriesResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/GetWalletAllowedCategoriesResponse";
import { GetAllPeopleGroupsResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/GetAllPeopleGroupsResponse";
import { GetDepositHistoryResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/GetDepositHistoryResponse";
import { GetPeopleGroupResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/GetPeopleGroupResponse";
import { GetPeopleGroupWalletBalanceResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/GetPeopleGroupWalletBalanceResponse";
import { GetWithdrawHistoryResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/GetWithdrawHistoryResponse";
import { HardDeletePeopleGroupResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/HardDeletePeopleGroupResponse";
import { UpdatePeopleGroupResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/UpdatePeopleGroupResponse";
import { UpdateWalletAllowedCategoriesResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/UpdateWalletAllowedCategoriesResponse";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { getApiErrorMessage } from "@/Application/utils/getApiErrorMessage";
import { backendUrl } from "@/Infrastructure/Config/backendUrl";

export class PeopleGroupRepository implements IPeopleGroupRepository {
  constructor(private readonly _http: IHttpMethod) {}

  Create = async (
    request: CreatePeopleGroupRequest,
  ): Promise<CreatePeopleGroupResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl("/api/PeopleGroup/create")}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    const payload: ApiResponse<CreatePeopleGroupResponse> = await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(payload.errors?.[0] ?? "ثبت گروه ناموفق بود.");
    }

    return payload.data;
  };

  Update = async (
    id: number,
    request: UpdatePeopleGroupRequest,
  ): Promise<UpdatePeopleGroupResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/PeopleGroup/update/${id}`)}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    );
    const payload: ApiResponse<UpdatePeopleGroupResponse> = await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(payload.errors?.[0] ?? "ویرایش گروه ناموفق بود.");
    }

    return payload.data;
  };

  GetAll = async (
    request: GetAllPeopleGroupsRequest = {},
  ): Promise<GetAllPeopleGroupsResponse> => {
    const url = new URL(`${backendUrl("/api/PeopleGroup/getall")}`);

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
    const payload: ApiResponse<GetAllPeopleGroupsResponse> =
      await response.json();

    return (
      payload.data ?? {
        groupes: [],
        page: 1,
        pageCount: 1,
        totalCount: 0,
      }
    );
  };

  Get = async (id: number): Promise<GetPeopleGroupResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/PeopleGroup/get/${id}`)}`,
    );
    const payload: ApiResponse<GetPeopleGroupResponse> = await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(payload.errors?.[0] ?? "گروه یافت نشد.");
    }

    return payload.data;
  };

  Active = async (id: number): Promise<ChangePeopleGroupStatusResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/PeopleGroup/active/${id}`)}`,
      {
        method: "PUT",
      },
    );
    const payload: ApiResponse<ChangePeopleGroupStatusResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(payload.errors?.[0] ?? "فعال‌سازی گروه ناموفق بود.");
    }

    return payload.data;
  };

  DeActive = async (id: number): Promise<ChangePeopleGroupStatusResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/PeopleGroup/deactive/${id}`)}`,
      {
        method: "PUT",
      },
    );

    let payload: unknown = null;
    try {
      payload = await response.json();
    } catch {
      throw new Error("غیرفعال‌سازی گروه ناموفق بود.");
    }

    const record =
      payload !== null && typeof payload === "object"
        ? (payload as Record<string, unknown>)
        : null;
    const data = (record?.data ?? record?.Data ?? null) as
      | ChangePeopleGroupStatusResponse
      | null;

    if (!response.ok || !data) {
      throw new Error(
        getApiErrorMessage(payload, "غیرفعال‌سازی گروه ناموفق بود."),
      );
    }

    return {
      groupId: data.groupId,
      isActive: Boolean(data.isActive),
    };
  };

  HardDelete = async (id: number): Promise<HardDeletePeopleGroupResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/PeopleGroup/harddelete/${id}`)}`,
      { method: "DELETE" },
    );

    let payload: unknown = null;
    try {
      payload = await response.json();
    } catch {
      throw new Error("حذف کامل گروه ناموفق بود.");
    }

    const record =
      payload !== null && typeof payload === "object"
        ? (payload as Record<string, unknown>)
        : null;
    const data = (record?.data ?? record?.Data ?? null) as
      | HardDeletePeopleGroupResponse
      | null;

    if (!data) {
      throw new Error(
        getApiErrorMessage(payload, "حذف کامل گروه ناموفق بود."),
      );
    }

    return {
      status: Boolean(data.status),
      tableName: data.tableName ?? null,
      constraintName: data.constraintName ?? null,
      message: data.message ?? null,
    };
  };

  CreateWallet = async (
    peopleGroupId: number,
    providerId: number,
  ): Promise<CreatePeopleGroupWalletResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/PeopleGroup/createwallet/${peopleGroupId}/${providerId}`)}`,
      { method: "POST" },
    );
    const payload: ApiResponse<CreatePeopleGroupWalletResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        payload.errors?.[0] ?? "ایجاد کیف‌پول گروه ناموفق بود.",
      );
    }

    return payload.data;
  };

  Deposit = async (
    peopleGroupId: number,
    request: DepositToPeopleGroupWalletRequest,
  ): Promise<DepositToPeopleGroupWalletResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/PeopleGroup/deposit/${peopleGroupId}`)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          providerId: request.providerId,
          amount: request.amount,
        }),
      },
    );
    const payload: ApiResponse<DepositToPeopleGroupWalletResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        payload.errors?.[0] ?? "واریز به کیف‌پول گروه ناموفق بود.",
      );
    }

    return payload.data;
  };

  GetWalletBalance = async (
    peopleGroupId: number,
    providerId: number,
  ): Promise<GetPeopleGroupWalletBalanceResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/PeopleGroup/walletbalance/${peopleGroupId}/${providerId}`)}`,
    );
    const payload: ApiResponse<GetPeopleGroupWalletBalanceResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        payload.errors?.[0] ?? "دریافت موجودی کیف‌پول ناموفق بود.",
      );
    }

    return payload.data;
  };

  GetDepositHistory = async (
    peopleGroupId: number,
    request: GetDepositHistoryRequest = {},
  ): Promise<GetDepositHistoryResponse> => {
    const url = new URL(
      `${backendUrl(`/api/PeopleGroup/deposithistory/${peopleGroupId}`)}`,
    );

    if (request.providerId != null) {
      url.searchParams.set("ProviderId", String(request.providerId));
    }
    if (request.startDate != null) {
      url.searchParams.set("StartDate", request.startDate);
    }
    if (request.endDate != null) {
      url.searchParams.set("EndDate", request.endDate);
    }
    if (request.minAmount != null) {
      url.searchParams.set("MinAmount", String(request.minAmount));
    }
    if (request.maxAmount != null) {
      url.searchParams.set("MaxAmount", String(request.maxAmount));
    }
    if (request.page != null) {
      url.searchParams.set("Page", String(request.page));
    }
    if (request.pageSize != null) {
      url.searchParams.set("PageSize", String(request.pageSize));
    }

    const response = await this._http.Fetch(url.toString());
    const payload: ApiResponse<GetDepositHistoryResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        payload.errors?.[0] ?? "دریافت تاریخچه واریز ناموفق بود.",
      );
    }

    return payload.data;
  };

  GetWithdrawHistory = async (
    peopleGroupId: number,
    request: GetWithdrawHistoryRequest = {},
  ): Promise<GetWithdrawHistoryResponse> => {
    const url = new URL(
      `${backendUrl(`/api/PeopleGroup/withdrawhistory/${peopleGroupId}`)}`,
    );

    if (request.startDate != null) {
      url.searchParams.set("StartDate", request.startDate);
    }
    if (request.endDate != null) {
      url.searchParams.set("EndDate", request.endDate);
    }
    if (request.minAmount != null) {
      url.searchParams.set("MinAmount", String(request.minAmount));
    }
    if (request.maxAmount != null) {
      url.searchParams.set("MaxAmount", String(request.maxAmount));
    }
    if (request.pageNumber != null) {
      url.searchParams.set("PageNumber", String(request.pageNumber));
    }
    if (request.pageSize != null) {
      url.searchParams.set("PageSize", String(request.pageSize));
    }

    const response = await this._http.Fetch(url.toString());
    const payload: ApiResponse<GetWithdrawHistoryResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        payload.errors?.[0] ?? "دریافت تاریخچه برداشت ناموفق بود.",
      );
    }

    return payload.data;
  };

  GetWalletAllowedCategories = async (
    peopleGroupId: number,
    providerId: number,
  ): Promise<GetWalletAllowedCategoriesResponse> => {
    const url = new URL(
      `${backendUrl(`/api/PeopleGroup/walletallowedcategories/${peopleGroupId}`)}`,
    );
    url.searchParams.set("providerId", String(providerId));

    const response = await this._http.Fetch(url.toString());
    const payload: ApiResponse<GetWalletAllowedCategoriesResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        payload.errors?.[0] ?? "دریافت زیردسته‌های مجاز کیف‌پول ناموفق بود.",
      );
    }

    return {
      walletId: Number(payload.data.walletId ?? 0),
      subCategoryIds: (payload.data.subCategoryIds ?? []).map(Number),
    };
  };

  CreateWalletAllowedCategories = async (
    peopleGroupId: number,
    request: CreateWalletAllowedCategoriesListRequest,
  ): Promise<CreateWalletAllowedCategoriesListResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/PeopleGroup/walletallowedcategories/${peopleGroupId}`)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          providerId: request.providerId,
          subCategoryIds: request.subCategoryIds ?? [],
        }),
      },
    );
    const payload: ApiResponse<CreateWalletAllowedCategoriesListResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        payload.errors?.[0] ?? "ثبت زیردسته‌های مجاز کیف‌پول ناموفق بود.",
      );
    }

    return {
      walletId: Number(payload.data.walletId),
      addedSubCategoryIds: (payload.data.addedSubCategoryIds ?? []).map(Number),
      alreadyAllowedSubCategoryIds: (
        payload.data.alreadyAllowedSubCategoryIds ?? []
      ).map(Number),
    };
  };

  UpdateWalletAllowedCategories = async (
    peopleGroupId: number,
    request: UpdateWalletAllowedCategoriesRequest,
  ): Promise<UpdateWalletAllowedCategoriesResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/PeopleGroup/walletallowedcategories/${peopleGroupId}`)}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          providerId: request.providerId,
          subCategoryIds: request.subCategoryIds ?? [],
        }),
      },
    );
    const payload: ApiResponse<UpdateWalletAllowedCategoriesResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        payload.errors?.[0] ?? "به‌روزرسانی زیردسته‌های مجاز کیف‌پول ناموفق بود.",
      );
    }

    return {
      walletId: Number(payload.data.walletId ?? 0),
      subCategoryIds: (payload.data.subCategoryIds ?? []).map(Number),
      addedSubCategoryIds: (payload.data.addedSubCategoryIds ?? []).map(Number),
      removedSubCategoryIds: (payload.data.removedSubCategoryIds ?? []).map(
        Number,
      ),
    };
  };
}
