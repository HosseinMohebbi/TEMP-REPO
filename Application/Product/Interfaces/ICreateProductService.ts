import type { CreateProductServiceInputDTO } from "../DTOs/Input/CreateProductServiceInputDTO";
import type { CreateProductServiceOutputDTO } from "../DTOs/Output/CreateProductServiceOutputDTO";

export interface ICreateProductService {
  Create: (
    input: CreateProductServiceInputDTO,
  ) => Promise<CreateProductServiceOutputDTO>;
}
