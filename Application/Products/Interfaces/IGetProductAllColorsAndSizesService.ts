import type { GetProductAllColorsAndSizesServiceInputDTO } from "../DTOs/Input/GetProductAllColorsAndSizesServiceInputDTO";
import type { GetProductAllColorsAndSizesServiceOutputDTO } from "../DTOs/Output/GetProductAllColorsAndSizesServiceOutputDTO";

export interface IGetProductAllColorsAndSizesService {
  GetAllColorsAndSizes: (
    input: GetProductAllColorsAndSizesServiceInputDTO,
  ) => Promise<GetProductAllColorsAndSizesServiceOutputDTO>;
}
