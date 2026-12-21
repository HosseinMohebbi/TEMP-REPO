import type { SetOrderPostCodeInputDTO } from "../DTOs/Inputs/SetOrderPostCodeInputDTO";
import type { SetOrderPostCodeOutputDTO } from "../DTOs/Outputs/SetOrderPostCodeOutputDTO";

export interface ISetOrderPostCodeService {
  SetPostCode: (
    input: SetOrderPostCodeInputDTO,
  ) => Promise<SetOrderPostCodeOutputDTO>;
}
