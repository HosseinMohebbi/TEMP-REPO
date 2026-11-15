import type { CreatePeopleGroupServiceInputDTO } from "../DTOs/Input/CreatePeopleGroupServiceInputDTO";
import type { CreatePeopleGroupServiceOutputDTO } from "../DTOs/Output/CreatePeopleGroupServiceOutputDTO";

export interface ICreatePeopleGroupService {
  Create: (
    input: CreatePeopleGroupServiceInputDTO,
  ) => Promise<CreatePeopleGroupServiceOutputDTO>;
}
