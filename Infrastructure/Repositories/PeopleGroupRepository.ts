import { ApiResponse } from "@/Application/Repos/Models/ApiResponse";
import { IPeopleGroupRepository } from "@/Application/Repos/PeopleGroup/Interface/IPeopleGroupRepository";
import { CreatePeopleGroupRequest } from "@/Application/Repos/PeopleGroup/Models/Requests/CreatePeopleGroupRequest";
import { GetAllPeopleGroupsRequest } from "@/Application/Repos/PeopleGroup/Models/Requests/GetAllPeopleGroupsRequest";
import { UpdatePeopleGroupRequest } from "@/Application/Repos/PeopleGroup/Models/Requests/UpdatePeopleGroupRequest";
import { ChangePeopleGroupStatusResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/ChangePeopleGroupStatusResponse";
import { CreatePeopleGroupResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/CreatePeopleGroupResponse";
import { GetAllPeopleGroupsResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/GetAllPeopleGroupsResponse";
import { GetPeopleGroupResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/GetPeopleGroupResponse";
import { UpdatePeopleGroupResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/UpdatePeopleGroupResponse";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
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
    const payload: ApiResponse<ChangePeopleGroupStatusResponse> =
      await response.json();

    if (!response.ok || !payload.data) {
      throw new Error(payload.errors?.[0] ?? "غیرفعال‌سازی گروه ناموفق بود.");
    }

    return payload.data;
  };
}
