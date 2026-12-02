import type { AllocateGroupCreditServiceInputDTO } from "../DTOs/Input/AllocateGroupCreditServiceInputDTO";
import type { AllocateGroupCreditServiceOutputDTO } from "../DTOs/Output/AllocateGroupCreditServiceOutputDTO";

export interface IAllocateGroupCreditService {
  Allocate: (
    input: AllocateGroupCreditServiceInputDTO,
  ) => Promise<AllocateGroupCreditServiceOutputDTO>;
}
