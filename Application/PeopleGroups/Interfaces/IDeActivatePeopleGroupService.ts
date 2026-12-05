import type { DeActivatePeopleGroupServiceOutputDTO } from "../DTOs/Output/DeActivatePeopleGroupServiceOutputDTO";

export interface IDeActivatePeopleGroupService {
  DeActivate: (id: number) => Promise<DeActivatePeopleGroupServiceOutputDTO>;
}
