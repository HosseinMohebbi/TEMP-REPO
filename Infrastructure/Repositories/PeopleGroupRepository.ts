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
import { CreateWalletAllowedCategoriesListResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/CreateWalletAllowedCategoriesListResponse";
import { DepositToPeopleGroupWalletResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/DepositToPeopleGroupWalletResponse";
import { GetWalletAllowedCategoriesResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/GetWalletAllowedCategoriesResponse";
import { GetAllPeopleGroupsResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/GetAllPeopleGroupsResponse";
import { GetDepositHistoryResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/GetDepositHistoryResponse";
import { GetDepositWalletRemainingResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/GetDepositWalletRemainingResponse";
import { GetPeopleGroupProfileResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/GetPeopleGroupProfileResponse";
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

  GetProfile = async (): Promise<GetPeopleGroupProfileResponse> => {
    const response = await this._http.Fetch(
      backendUrl("/api/PeopleGroup/profile"),
    );
    const payload: ApiResponse<GetPeopleGroupProfileResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(
        payload.errors?.[0] ?? "دریافت پروفایل گروه ناموفق بود.",
      );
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
    const payload = (await response.json()) as Record<string, unknown>;

    if (!response.ok) {
      throw new Error(
        getApiErrorMessage(payload, "واریز به کیف‌پول گروه ناموفق بود."),
      );
    }

    const data = (payload.data ?? payload.Data ?? {}) as Record<
      string,
      unknown
    >;

    return {
      depositId: Number(data.depositId ?? data.DepositId ?? 0),
      amount: Number(data.amount ?? data.Amount ?? 0),
    };
  };

  GetWalletBalance = async (
    peopleGroupId: number,
    providerId: number,
  ): Promise<GetPeopleGroupWalletBalanceResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/PeopleGroup/walletbalance/${peopleGroupId}/${providerId}`)}`,
    );
    const payload = (await response.json()) as Record<string, unknown>;

    if (!response.ok) {
      throw new Error(
        getApiErrorMessage(payload, "دریافت موجودی کیف‌پول ناموفق بود."),
      );
    }

    const data = (payload.data ?? payload.Data ?? {}) as Record<
      string,
      unknown
    >;
    const rawDeposits = (data.deposits ?? data.Deposits ?? []) as unknown[];

    return {
      peopleGroupId: Number(data.peopleGroupId ?? data.PeopleGroupId ?? peopleGroupId),
      providerId: Number(data.providerId ?? data.ProviderId ?? providerId),
      balance: Number(data.balance ?? data.Balance ?? 0),
      deposits: rawDeposits.map((item) => {
        const deposit = (item ?? {}) as Record<string, unknown>;
        return {
          depositId: Number(deposit.depositId ?? deposit.DepositId ?? 0),
          amount: Number(deposit.amount ?? deposit.Amount ?? 0),
          withdrawnAmount: Number(
            deposit.withdrawnAmount ?? deposit.WithdrawnAmount ?? 0,
          ),
          remainingAmount: Number(
            deposit.remainingAmount ?? deposit.RemainingAmount ?? 0,
          ),
          isActive: Boolean(deposit.isActive ?? deposit.IsActive ?? false),
          createdAt: String(deposit.createdAt ?? deposit.CreatedAt ?? ""),
        };
      }),
    };
  };

  GetDepositRemaining = async (
    depositId: number,
  ): Promise<GetDepositWalletRemainingResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/PeopleGroup/depositremaining/${depositId}`)}`,
    );
    const payload = (await response.json()) as Record<string, unknown>;

    if (!response.ok) {
      throw new Error(
        getApiErrorMessage(payload, "دریافت مانده واریز ناموفق بود."),
      );
    }

    const data = (payload.data ?? payload.Data ?? {}) as Record<
      string,
      unknown
    >;

    return {
      depositId: Number(data.depositId ?? data.DepositId ?? depositId),
      peopleGroupId: Number(data.peopleGroupId ?? data.PeopleGroupId ?? 0),
      providerId: Number(data.providerId ?? data.ProviderId ?? 0),
      providerName: String(data.providerName ?? data.ProviderName ?? ""),
      amount: Number(data.amount ?? data.Amount ?? 0),
      withdrawnAmount: Number(
        data.withdrawnAmount ?? data.WithdrawnAmount ?? 0,
      ),
      remainingAmount: Number(
        data.remainingAmount ?? data.RemainingAmount ?? 0,
      ),
      isActive: Boolean(data.isActive ?? data.IsActive ?? false),
      createdAt: String(data.createdAt ?? data.CreatedAt ?? ""),
    };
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
    const payload = (await response.json()) as Record<string, unknown>;

    if (!response.ok) {
      throw new Error(
        getApiErrorMessage(payload, "دریافت تاریخچه واریز ناموفق بود."),
      );
    }

    const data = (payload.data ?? payload.Data ?? {}) as Record<
      string,
      unknown
    >;
    const rawDeposits = (data.deposits ?? data.Deposits ?? []) as unknown[];

    return {
      deposits: rawDeposits.map((item) => {
        const deposit = (item ?? {}) as Record<string, unknown>;
        return {
          id: Number(deposit.id ?? deposit.Id ?? 0),
          depositId: Number(
            deposit.depositId ?? deposit.DepositId ?? deposit.id ?? deposit.Id ?? 0,
          ),
          providerId: Number(deposit.providerId ?? deposit.ProviderId ?? 0),
          providerName: String(
            deposit.providerName ?? deposit.ProviderName ?? "",
          ),
          amount: Number(deposit.amount ?? deposit.Amount ?? 0),
          withdrawnAmount: Number(
            deposit.withdrawnAmount ?? deposit.WithdrawnAmount ?? 0,
          ),
          remainingAmount: Number(
            deposit.remainingAmount ?? deposit.RemainingAmount ?? 0,
          ),
          isActive: Boolean(deposit.isActive ?? deposit.IsActive ?? false),
          createdAt: String(deposit.createdAt ?? deposit.CreatedAt ?? ""),
        };
      }),
      page: Number(data.page ?? data.Page ?? request.page ?? 1),
      pageCount: Number(data.pageCount ?? data.PageCount ?? 1),
      totalCount: Number(data.totalCount ?? data.TotalCount ?? 0),
    };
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
    const payload = (await response.json()) as Record<string, unknown>;

    if (!response.ok) {
      throw new Error(
        getApiErrorMessage(payload, "دریافت تاریخچه برداشت ناموفق بود."),
      );
    }

    const data = (payload.data ?? payload.Data ?? {}) as Record<
      string,
      unknown
    >;
    const rawOrders = (data.orders ?? data.Orders ?? []) as unknown[];

    return {
      orders: rawOrders.map((orderItem) => {
        const order = (orderItem ?? {}) as Record<string, unknown>;
        const rawItems = (order.items ?? order.Items ?? []) as unknown[];
        return {
          orderId: Number(order.orderId ?? order.OrderId ?? 0),
          peopleGroupId: Number(
            order.peopleGroupId ?? order.PeopleGroupId ?? peopleGroupId,
          ),
          peopleGroupName: String(
            order.peopleGroupName ?? order.PeopleGroupName ?? "",
          ),
          createrUserId: Number(
            order.createrUserId ?? order.CreaterUserId ?? 0,
          ),
          createrUserFullName: String(
            order.createrUserFullName ?? order.CreaterUserFullName ?? "",
          ),
          items: rawItems.map((rawItem) => {
            const item = (rawItem ?? {}) as Record<string, unknown>;
            return {
              id: Number(item.id ?? item.Id ?? 0),
              depositId: Number(item.depositId ?? item.DepositId ?? 0),
              providerId: Number(item.providerId ?? item.ProviderId ?? 0),
              price: Number(item.price ?? item.Price ?? 0),
              paidFromWallet: Number(
                item.paidFromWallet ?? item.PaidFromWallet ?? 0,
              ),
              productName: String(item.productName ?? item.ProductName ?? ""),
            };
          }),
        };
      }),
      pageNumber: Number(
        data.pageNumber ?? data.PageNumber ?? request.pageNumber ?? 1,
      ),
      pageSize: Number(data.pageSize ?? data.PageSize ?? request.pageSize ?? 10),
      totalCount: Number(data.totalCount ?? data.TotalCount ?? 0),
    };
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

    const data = payload.data as GetWalletAllowedCategoriesResponse & {
      DepositId?: number;
      SubCategoryIds?: number[];
    };

    return {
      depositId: Number(data.depositId ?? data.DepositId ?? 0),
      subCategoryIds: (data.subCategoryIds ?? data.SubCategoryIds ?? []).map(
        Number,
      ),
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

    const data = payload.data as CreateWalletAllowedCategoriesListResponse & {
      DepositId?: number;
      AddedSubCategoryIds?: number[];
      AlreadyAllowedSubCategoryIds?: number[];
    };

    return {
      depositId: Number(data.depositId ?? data.DepositId ?? 0),
      addedSubCategoryIds: (
        data.addedSubCategoryIds ??
        data.AddedSubCategoryIds ??
        []
      ).map(Number),
      alreadyAllowedSubCategoryIds: (
        data.alreadyAllowedSubCategoryIds ??
        data.AlreadyAllowedSubCategoryIds ??
        []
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

    const data = payload.data as UpdateWalletAllowedCategoriesResponse & {
      DepositId?: number;
      SubCategoryIds?: number[];
      AddedSubCategoryIds?: number[];
      RemovedSubCategoryIds?: number[];
    };

    return {
      depositId: Number(data.depositId ?? data.DepositId ?? 0),
      subCategoryIds: (data.subCategoryIds ?? data.SubCategoryIds ?? []).map(
        Number,
      ),
      addedSubCategoryIds: (
        data.addedSubCategoryIds ??
        data.AddedSubCategoryIds ??
        []
      ).map(Number),
      removedSubCategoryIds: (
        data.removedSubCategoryIds ??
        data.RemovedSubCategoryIds ??
        []
      ).map(Number),
    };
  };
}
