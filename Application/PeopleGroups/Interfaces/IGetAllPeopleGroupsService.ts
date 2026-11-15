import type { GetAllPeopleGroupsServiceInputDTO } from "../DTOs/Input/GetAllPeopleGroupsServiceInputDTO";
import type { GetAllPeopleGroupsServiceOutputDTO } from "../DTOs/Output/GetAllPeopleGroupsServiceOutputDTO";

export interface IGetAllPeopleGroupsService {
  GetAll: (
    input?: GetAllPeopleGroupsServiceInputDTO,
  ) => Promise<GetAllPeopleGroupsServiceOutputDTO>;
}
