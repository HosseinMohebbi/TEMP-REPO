import { GetCategoriesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetCategoriesResponse";
import { GetCitiesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetCitiesResponse";
import { GetProviderTypesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProviderTypesResponse";
import { GetProvincesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProvincesResponse";

export interface IAttributesRepository {
  GetCategories: () => Promise<GetCategoriesResponse[]>;
  GetProvinces: () => Promise<GetProvincesResponse[]>;
  GetCities: (provinceId?: number) => Promise<GetCitiesResponse[]>;
  GetProviderTypes: () => Promise<GetProviderTypesResponse[]>;
}
