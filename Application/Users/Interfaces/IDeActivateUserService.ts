import type { DeActivateUserServiceOutputDTO } from "../DTOs/Output/DeActivateUserServiceOutputDTO";

export interface IDeActivateUserService {
  DeActivate: (id: number) => Promise<DeActivateUserServiceOutputDTO>;
}
