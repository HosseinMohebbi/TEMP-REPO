import type { IHttp } from "@/Application/Http/Interfaces/IHttp";
import { IAttributesRepository } from "@/Application/Repos/Interface/IAttributesRepository";
import type { ApiEnvelope } from "@/Application/Repos/Models/ApiEnvelope";
import { GetActivityTypesResponse } from "../../Application/Repos/Models/GetActivityTypesResponse";
import { GetCategoriesResponse } from "../../Application/Repos/Models/GetCategoriesResponse";
import { GetProvincesResponse } from "../../Application/Repos/Models/GetProvincesResponse";

export class AttributesRepository implements IAttributesRepository {
  private readonly _http: IHttp;

  constructor(http: IHttp) {
    this._http = http;
  }

  GetCategories = async (): Promise<GetCategoriesResponse[]> => {
    const response = await this._http.fetch<
      ApiEnvelope<GetCategoriesResponse[]>
    >({
      url: "/Attributes/getcategories",
      method: "GET",
    });

    return response.data.data ?? [];
  };

  GetProvinces = async (): Promise<GetProvincesResponse[]> => {
    const response = await this._http.fetch<
      ApiEnvelope<GetProvincesResponse[]>
    >({
      url: "/Geo/getprovinces",
      method: "GET",
    });

    return response.data.data ?? [];
  };

  GetActivityTypes = async (): Promise<GetActivityTypesResponse[]> => {
    const response = await this._http.fetch<
      ApiEnvelope<GetActivityTypesResponse[]>
    >({
      url: "/Attributes/getprovidertypes",
      method: "GET",
    });

    return response.data.data ?? [];
  };
}
