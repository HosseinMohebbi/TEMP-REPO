import type { DeleteAttributeServiceInputDTO } from "../DTOs/Input/DeleteAttributeServiceInputDTO";
import type { DeleteAttributeServiceOutputDTO } from "../DTOs/Output/DeleteAttributeServiceOutputDTO";

export interface IDeleteAttributeService {
  DeleteCategory: (
    input: DeleteAttributeServiceInputDTO,
  ) => Promise<DeleteAttributeServiceOutputDTO>;
  DeleteProductMainCategory: (
    input: DeleteAttributeServiceInputDTO,
  ) => Promise<DeleteAttributeServiceOutputDTO>;
  DeleteProductSubCategory: (
    input: DeleteAttributeServiceInputDTO,
  ) => Promise<DeleteAttributeServiceOutputDTO>;
  DeleteProductColor: (
    input: DeleteAttributeServiceInputDTO,
  ) => Promise<DeleteAttributeServiceOutputDTO>;
  DeleteProductBrand: (
    input: DeleteAttributeServiceInputDTO,
  ) => Promise<DeleteAttributeServiceOutputDTO>;
  DeleteProductMaterial: (
    input: DeleteAttributeServiceInputDTO,
  ) => Promise<DeleteAttributeServiceOutputDTO>;
  DeleteProductUnit: (
    input: DeleteAttributeServiceInputDTO,
  ) => Promise<DeleteAttributeServiceOutputDTO>;
  DeleteProductSizeUnit: (
    input: DeleteAttributeServiceInputDTO,
  ) => Promise<DeleteAttributeServiceOutputDTO>;
  DeleteProductType: (
    input: DeleteAttributeServiceInputDTO,
  ) => Promise<DeleteAttributeServiceOutputDTO>;
  DeleteServiceCostCategory: (
    input: DeleteAttributeServiceInputDTO,
  ) => Promise<DeleteAttributeServiceOutputDTO>;
  DeleteServiceCostCategoryCost: (
    input: DeleteAttributeServiceInputDTO,
  ) => Promise<DeleteAttributeServiceOutputDTO>;
}
