import { IAttributesRepository } from "@/Application/Repos/Attributes/Interface/IAttributesRepository";
import { GetCategoriesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetCategoriesResponse";
import { GetCitiesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetCitiesResponse";
import { GetProviderTypesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProviderTypesResponse";
import { GetProvincesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProvincesResponse";
import { ApiResponse } from "@/Application/Repos/Models/ApiResponse";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";

export class AttributesRepository implements IAttributesRepository {
  constructor(private readonly _http: IHttpMethod) {}

  GetCategories = async (): Promise<GetCategoriesResponse[]> => {
    const response = await this._http.Fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/Attributes/getcategories`,
    );
    const payload: ApiResponse<GetCategoriesResponse[]> = await response.json();
    return payload.data ?? [];
  };

  GetProvinces = async (): Promise<GetProvincesResponse[]> => {
    const response = await this._http.Fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/Geo/getprovinces`,
    );
    const payload: ApiResponse<GetProvincesResponse[]> = await response.json();
    return payload.data ?? [];
  };

  GetCities = async (provinceId?: number): Promise<GetCitiesResponse[]> => {
    const url = new URL(`${process.env.NEXT_PUBLIC_API_URL}/api/Geo/getcities`);

    if (provinceId != null) {
      url.searchParams.set("ProvinceId", String(provinceId));
    }

    const response = await this._http.Fetch(url.toString());
    const payload: ApiResponse<GetCitiesResponse[]> = await response.json();
    return payload.data ?? [];
  };

  GetProviderTypes = async (): Promise<GetProviderTypesResponse[]> => {
    const response = await this._http.Fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/Attributes/getprovidertypes`,
    );
    const payload: ApiResponse<GetProviderTypesResponse[]> = await response.json();
    return payload.data ?? [];
  };
}
