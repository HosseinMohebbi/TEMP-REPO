import type { ActiveUserServiceOutputDTO } from "../DTOs/Output/ActiveUserServiceOutputDTO";

export interface IActiveUserService {
  Active: (id: number) => Promise<ActiveUserServiceOutputDTO>;
}
