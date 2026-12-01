import type { GetGroupCreditsServiceInputDTO } from "../DTOs/Input/GetGroupCreditsServiceInputDTO";
import type { GetGroupCreditsServiceOutputDTO } from "../DTOs/Output/GetGroupCreditsServiceOutputDTO";

export interface IGetGroupCreditsService {
  GetByGroupId: (
    input: GetGroupCreditsServiceInputDTO,
  ) => Promise<GetGroupCreditsServiceOutputDTO>;
}
