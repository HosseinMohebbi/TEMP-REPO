import type { GetPeopleGroupProfileServiceOutputDTO } from "../DTOs/Output/GetPeopleGroupProfileServiceOutputDTO";

export interface IGetPeopleGroupProfileService {
  Get: () => Promise<GetPeopleGroupProfileServiceOutputDTO>;
}
