import type { UpdatePeopleGroupServiceInputDTO } from "../DTOs/Input/UpdatePeopleGroupServiceInputDTO";
import type { UpdatePeopleGroupServiceOutputDTO } from "../DTOs/Output/UpdatePeopleGroupServiceOutputDTO";

export interface IUpdatePeopleGroupService {
  Update: (
    input: UpdatePeopleGroupServiceInputDTO,
  ) => Promise<UpdatePeopleGroupServiceOutputDTO>;
}
