import type { GetPeopleGroupServiceOutputDTO } from "../DTOs/Output/GetPeopleGroupServiceOutputDTO";

export interface IGetPeopleGroupService {
  GetById: (id: number) => Promise<GetPeopleGroupServiceOutputDTO>;
}
