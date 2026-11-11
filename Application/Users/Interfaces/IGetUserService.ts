import type { GetUserServiceOutputDTO } from "../DTOs/Output/GetUserServiceOutputDTO";

export interface IGetUserService {
  GetById: (id: number) => Promise<GetUserServiceOutputDTO>;
}
