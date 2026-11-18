import { GetAllCitiesResponse } from "@/Application/Repos/Geo/Models/Responses/GetAllCitiesResponse";
import { GetAllProvincesResponse } from "@/Application/Repos/Geo/Models/Responses/GetAllProvincesResponse";

export interface IGeoRepository {
  GetProvinces: () => Promise<GetAllProvincesResponse[]>;
  GetCities: (provinceId?: number) => Promise<GetAllCitiesResponse[]>;
}