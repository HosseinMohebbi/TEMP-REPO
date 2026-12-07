import type { ActivePeopleGroupServiceOutputDTO } from "../DTOs/Output/ActivePeopleGroupServiceOutputDTO";

export interface IActivePeopleGroupService {
  Active: (id: number) => Promise<ActivePeopleGroupServiceOutputDTO>;
}
