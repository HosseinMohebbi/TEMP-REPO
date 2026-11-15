import type { ChangePeopleGroupStatusServiceOutputDTO } from "../DTOs/Output/ChangePeopleGroupStatusServiceOutputDTO";

export interface IChangePeopleGroupStatusService {
  Activate: (id: number) => Promise<ChangePeopleGroupStatusServiceOutputDTO>;
  Deactivate: (id: number) => Promise<ChangePeopleGroupStatusServiceOutputDTO>;
}
