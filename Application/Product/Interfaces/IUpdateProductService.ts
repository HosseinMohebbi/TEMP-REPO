import type { UpdateProductServiceInputDTO } from "../DTOs/Input/UpdateProductServiceInputDTO";
import type { UpdateProductServiceOutputDTO } from "../DTOs/Output/UpdateProductServiceOutputDTO";

export interface IUpdateProductService {
  Update: (
    input: UpdateProductServiceInputDTO,
  ) => Promise<UpdateProductServiceOutputDTO>;
}
