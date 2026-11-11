import { GetProvincesServiceOutputDTO } from "../DTOs/Output/GetProvincesServiceOutputDTO";

export interface IGetProvincesService {
  GetProvinces: () => Promise<GetProvincesServiceOutputDTO[]>;
}
