import { GetCitiesServiceOutputDTO } from "../DTOs/Output/GetCitiesServiceOutputDTO";

export interface IGetCitiesService {
  GetCities: (provinceId?: number) => Promise<GetCitiesServiceOutputDTO[]>;
}
