import { GetActivityTypesServiceOutputDTO } from "../DTOs/Output/GetActivityTypesServiceOutputDTO";

export interface IGetActivityTypesService {
  GetActivityTypes: () => Promise<GetActivityTypesServiceOutputDTO[]>;
}
