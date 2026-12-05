import type { HardDeleteUserServiceOutputDTO } from "../DTOs/Output/HardDeleteUserServiceOutputDTO";

export interface IHardDeleteUserService {
  HardDelete: (id: number) => Promise<HardDeleteUserServiceOutputDTO>;
}
