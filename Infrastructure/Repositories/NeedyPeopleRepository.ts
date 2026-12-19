import { INeedyPeopleRepository } from "@/Application/Repos/NeedyPeople/Interface/INeedyPeopleRepository";
import { CreateNeedyPersonRequest } from "@/Application/Repos/NeedyPeople/Models/Requests/CreateNeedyPersonRequest";
import { UpdateNeedyPersonRequest } from "@/Application/Repos/NeedyPeople/Models/Requests/UpdateNeedyPersonRequest";
import { CreateNeedyPersonResponse } from "@/Application/Repos/NeedyPeople/Models/Responses/CreateNeedyPersonResponse";
import { DeleteNeedyPersonResponse } from "@/Application/Repos/NeedyPeople/Models/Responses/DeleteNeedyPersonResponse";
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
}
