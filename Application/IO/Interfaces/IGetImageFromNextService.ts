import type { GetImageFromNextServiceInputDTO } from "../DTOs/Input/GetImageFromNextServiceInputDTO";
import type { GetImageFromNextServiceOutputDTO } from "../DTOs/Output/GetImageFromNextServiceOutputDTO";

export interface IGetImageFromNextService {
  Get: (
    input: GetImageFromNextServiceInputDTO,
  ) => Promise<GetImageFromNextServiceOutputDTO>;
}
