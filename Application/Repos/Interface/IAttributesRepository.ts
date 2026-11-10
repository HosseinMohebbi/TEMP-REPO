import { GetActivityTypesResponse } from "@/Application/Repos/Models/GetActivityTypesResponse";
import { GetCategoriesResponse } from "@/Application/Repos/Models/GetCategoriesResponse";
import { GetProvincesResponse } from "@/Application/Repos/Models/GetProvincesResponse";

export interface IAttributesRepository {
  GetCategories: () => GetCategoriesResponse[];
  GetProvinces: () => GetProvincesResponse[];
  GetActivityTypes: () => GetActivityTypesResponse[];
}
