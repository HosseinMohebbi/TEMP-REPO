import { ApiResponse } from "@/Application/Repos/Models/ApiResponse";
import { IGeoRepository } from "@/Application/Repos/Geo/Interface/IGeoRepository";
import { GetAllCitiesResponse } from "@/Application/Repos/Geo/Models/Responses/GetAllCitiesResponse";
import { GetAllProvincesResponse } from "@/Application/Repos/Geo/Models/Responses/GetAllProvincesResponse";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { backendUrl } from "@/Infrastructure/Config/backendUrl";

export class GeoRepository implements IGeoRepository {
  constructor(private readonly _http: IHttpMethod) {}

  GetProvinces = async (): Promise<GetAllProvincesResponse[]> => {
    const response = await this._http.Fetch(
      backendUrl("/api/Geo/getprovinces"),
    );
    const payload: ApiResponse<GetAllProvincesResponse[]> = await response.json();
    return payload.data ?? [];
  };

  GetCities = async (provinceId?: number): Promise<GetAllCitiesResponse[]> => {
    const url = new URL(backendUrl("/api/Geo/getcities"));

    if (provinceId != null) {
      url.searchParams.set("ProvinceId", String(provinceId));
    }

    const response = await this._http.Fetch(url.toString());
    const payload: ApiResponse<GetAllCitiesResponse[]> = await response.json();
    return payload.data ?? [];
  };
}