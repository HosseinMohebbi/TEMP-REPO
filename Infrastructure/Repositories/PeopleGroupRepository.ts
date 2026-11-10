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

export class PeopleGroupRepository implements IPeopleGroupRepository {
  constructor(private readonly _http: IHttpMethod) {}

  Create = async (
    request: CreatePeopleGroupRequest,
  ): Promise<CreatePeopleGroupResponse> => {
    const response = await this._http.Fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/PeopleGroup/create`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(request),
    });
    const payload: ApiResponse<CreatePeopleGroupResponse> = await response.json();
    return payload.data;
  };

  Update = async (
    id: number,
    request: UpdatePeopleGroupRequest,
  ): Promise<UpdatePeopleGroupResponse> => {
    const response = await this._http.Fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/PeopleGroup/update/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(request),
    });
    const payload: ApiResponse<UpdatePeopleGroupResponse> = await response.json();
    return payload.data;
  };

  GetAll = async (
    request: GetAllPeopleGroupsRequest = {},
  ): Promise<GetAllPeopleGroupsResponse> => {
    const url = new URL(
      `${process.env.NEXT_PUBLIC_API_URL}/api/PeopleGroup/getall`,
    );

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
    const payload: ApiResponse<GetAllPeopleGroupsResponse> = await response.json();
    return payload.data;
  };

  Get = async (id: number): Promise<GetPeopleGroupResponse> => {
    const response = await this._http.Fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/PeopleGroup/get/${id}`);
    const payload: ApiResponse<GetPeopleGroupResponse> = await response.json();
    return payload.data;
  };

  Active = async (id: number): Promise<ChangePeopleGroupStatusResponse> => {
    const response = await this._http.Fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/PeopleGroup/active/${id}`, {
      method: "PUT",
    });
    const payload: ApiResponse<ChangePeopleGroupStatusResponse> = await response.json();
    return payload.data;
  };

  DeActive = async (id: number): Promise<ChangePeopleGroupStatusResponse> => {
    const response = await this._http.Fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/PeopleGroup/deactive/${id}`, {
      method: "PUT",
    });
    const payload: ApiResponse<ChangePeopleGroupStatusResponse> = await response.json();
    return payload.data;
  };
}
