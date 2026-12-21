import { INeedyPeopleRepository } from "@/Application/Repos/NeedyPeople/Interface/INeedyPeopleRepository";
import { CreateNeedyPersonRequest } from "@/Application/Repos/NeedyPeople/Models/Requests/CreateNeedyPersonRequest";
import { GetNeedyPeopleRequest } from "@/Application/Repos/NeedyPeople/Models/Requests/GetNeedyPeopleRequest";
import { UpdateNeedyPersonRequest } from "@/Application/Repos/NeedyPeople/Models/Requests/UpdateNeedyPersonRequest";
import { CreateNeedyPersonResponse } from "@/Application/Repos/NeedyPeople/Models/Responses/CreateNeedyPersonResponse";
import { DeleteNeedyPersonResponse } from "@/Application/Repos/NeedyPeople/Models/Responses/DeleteNeedyPersonResponse";
import { GetNeedyPeopleResponse } from "@/Application/Repos/NeedyPeople/Models/Responses/GetNeedyPeopleResponse";
import { UpdateNeedyPersonResponse } from "@/Application/Repos/NeedyPeople/Models/Responses/UpdateNeedyPersonResponse";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { getApiErrorMessage } from "@/Application/utils/getApiErrorMessage";
import { backendUrl } from "@/Infrastructure/Config/backendUrl";

function readData(payload: unknown): Record<string, unknown> {
  if (payload == null || typeof payload !== "object") {
    return {};
  }

  const record = payload as Record<string, unknown>;
  const data = record.data ?? record.Data;
  if (data != null && typeof data === "object") {
    return data as Record<string, unknown>;
  }

  return {};
}

export class NeedyPeopleRepository implements INeedyPeopleRepository {
  constructor(private readonly _http: IHttpMethod) {}

  private parseJson = async (response: Response, fallback: string) => {
    let payload: unknown = null;
    try {
      payload = await response.json();
    } catch {
      throw new Error(fallback);
    }

    if (!response.ok) {
      throw new Error(getApiErrorMessage(payload, fallback));
    }

    return readData(payload);
  };

  Create = async (
    request: CreateNeedyPersonRequest,
  ): Promise<CreateNeedyPersonResponse> => {
    const response = await this._http.Fetch(backendUrl("/api/needy-people"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName: request.firstName,
        lastName: request.lastName,
        nationalId: request.nationalId,
        gender: request.gender,
        phoneNumber: request.phoneNumber,
        cityId: request.cityId,
        provinceId: request.provinceId,
      }),
    });
    const data = await this.parseJson(response, "ثبت فرد نیازمند ناموفق بود.");
    return {
      needyPersonId: Number(data.needyPersonId ?? data.NeedyPersonId ?? 0),
    };
  };

  Update = async (
    request: UpdateNeedyPersonRequest,
  ): Promise<UpdateNeedyPersonResponse> => {
    const response = await this._http.Fetch(backendUrl("/api/needy-people"), {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        needyPersonId: request.needyPersonId,
        firstName: request.firstName,
        lastName: request.lastName,
        nationalId: request.nationalId,
        gender: request.gender,
        phoneNumber: request.phoneNumber,
        cityId: request.cityId,
        provinceId: request.provinceId,
      }),
    });
    const data = await this.parseJson(
      response,
      "ویرایش فرد نیازمند ناموفق بود.",
    );
    return {
      needyPersonId: Number(
        data.needyPersonId ?? data.NeedyPersonId ?? request.needyPersonId,
      ),
    };
  };

  Delete = async (
    needyPersonId: number,
  ): Promise<DeleteNeedyPersonResponse> => {
    const response = await this._http.Fetch(
      backendUrl(`/api/needy-people/${needyPersonId}`),
      { method: "DELETE" },
    );
    const data = await this.parseJson(response, "حذف فرد نیازمند ناموفق بود.");
    return {
      needyPersonId: Number(
        data.needyPersonId ?? data.NeedyPersonId ?? needyPersonId,
      ),
    };
  };

  Get = async (
    request: GetNeedyPeopleRequest = {},
  ): Promise<GetNeedyPeopleResponse> => {
    const page = request.page && request.page > 0 ? request.page : 1;
    const pageSize =
      request.pageSize && request.pageSize > 0 ? request.pageSize : 10;
    const url = new URL(backendUrl("/api/needy-people"));

    if (request.searchQuery?.trim()) {
      url.searchParams.set("SearchQuery", request.searchQuery.trim());
    }
    if (request.cityId != null && request.cityId > 0) {
      url.searchParams.set("CityId", String(request.cityId));
    }
    if (request.provinceId != null && request.provinceId > 0) {
      url.searchParams.set("ProvinceId", String(request.provinceId));
    }
    if (request.gender != null) {
      url.searchParams.set("Gender", String(request.gender));
    }
    url.searchParams.set("Page", String(page));
    url.searchParams.set("PageSize", String(pageSize));

    const response = await this._http.Fetch(url.toString(), { method: "GET" });
    const data = await this.parseJson(
      response,
      "دریافت لیست ادریافت کنندگان ناموفق بود.",
    );
    const rawItems = (data.data ?? data.Data) as unknown;
    const items = Array.isArray(rawItems)
      ? rawItems
          .filter((item): item is Record<string, unknown> => {
            return item != null && typeof item === "object";
          })
          .map((item) => ({
            id: Number(item.id ?? item.Id ?? 0),
            firstName: String(item.firstName ?? item.FirstName ?? ""),
            lastName: String(item.lastName ?? item.LastName ?? ""),
            nationalId: String(item.nationalId ?? item.NationalId ?? ""),
            gender: Number(
              item.gender ?? item.Gender ?? 0,
            ) as GetNeedyPeopleResponse["data"][number]["gender"],
            phoneNumber: String(item.phoneNumber ?? item.PhoneNumber ?? ""),
            cityId: Number(item.cityId ?? item.CityId ?? 0),
            cityName: String(item.cityName ?? item.CityName ?? ""),
            provinceId: Number(item.provinceId ?? item.ProvinceId ?? 0),
            provinceName: String(item.provinceName ?? item.ProvinceName ?? ""),
          }))
      : [];

    return {
      data: items,
      page: Number(data.page ?? data.Page ?? page),
      totalPages: Number(data.totalPages ?? data.TotalPages ?? 0),
      totalCount: Number(data.totalCount ?? data.TotalCount ?? 0),
      pageSize: Number(data.pageSize ?? data.PageSize ?? pageSize),
    };
  };
}
