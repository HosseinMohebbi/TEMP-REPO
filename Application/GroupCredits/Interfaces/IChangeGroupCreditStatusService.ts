import type { ChangeGroupCreditStatusServiceOutputDTO } from "../DTOs/Output/ChangeGroupCreditStatusServiceOutputDTO";

export interface IChangeGroupCreditStatusService {
  Activate: (id: number) => Promise<ChangeGroupCreditStatusServiceOutputDTO>;
  Deactivate: (id: number) => Promise<ChangeGroupCreditStatusServiceOutputDTO>;
}
