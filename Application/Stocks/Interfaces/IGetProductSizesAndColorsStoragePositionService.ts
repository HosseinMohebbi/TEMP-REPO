import type { GetProductSizesAndColorsStoragePositionServiceInputDTO } from "../DTOs/Input/GetProductSizesAndColorsStoragePositionServiceInputDTO";
import type { GetProductSizesAndColorsStoragePositionServiceOutputDTO } from "../DTOs/Output/GetProductSizesAndColorsStoragePositionServiceOutputDTO";

export interface IGetProductSizesAndColorsStoragePositionService {
  GetByProductId: (
    input: GetProductSizesAndColorsStoragePositionServiceInputDTO,
  ) => Promise<GetProductSizesAndColorsStoragePositionServiceOutputDTO>;
}
