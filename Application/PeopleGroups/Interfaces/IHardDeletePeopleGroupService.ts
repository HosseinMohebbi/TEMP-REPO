import type { HardDeletePeopleGroupServiceOutputDTO } from "../DTOs/Output/HardDeletePeopleGroupServiceOutputDTO";

export interface IHardDeletePeopleGroupService {
  HardDelete: (id: number) => Promise<HardDeletePeopleGroupServiceOutputDTO>;
}
