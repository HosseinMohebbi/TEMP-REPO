import type { ChangeAttributeActiveStatusServiceOutputDTO } from "../DTOs/Output/ChangeAttributeActiveStatusServiceOutputDTO";

export interface IChangeAttributeActiveStatusService {
  ActiveCategory: (
    id: number,
  ) => Promise<ChangeAttributeActiveStatusServiceOutputDTO>;
  DeActiveCategory: (
    id: number,
  ) => Promise<ChangeAttributeActiveStatusServiceOutputDTO>;

  ActiveProductMainCategory: (
    id: number,
  ) => Promise<ChangeAttributeActiveStatusServiceOutputDTO>;
  DeActiveProductMainCategory: (
    id: number,
  ) => Promise<ChangeAttributeActiveStatusServiceOutputDTO>;

  ActiveProductSubCategory: (
    id: number,
  ) => Promise<ChangeAttributeActiveStatusServiceOutputDTO>;
  DeActiveProductSubCategory: (
    id: number,
  ) => Promise<ChangeAttributeActiveStatusServiceOutputDTO>;

  ActiveProductColor: (
    id: number,
  ) => Promise<ChangeAttributeActiveStatusServiceOutputDTO>;
  DeActiveProductColor: (
    id: number,
  ) => Promise<ChangeAttributeActiveStatusServiceOutputDTO>;

  ActiveProductBrand: (
    id: number,
  ) => Promise<ChangeAttributeActiveStatusServiceOutputDTO>;
  DeActiveProductBrand: (
    id: number,
  ) => Promise<ChangeAttributeActiveStatusServiceOutputDTO>;

  ActiveProductMaterial: (
    id: number,
  ) => Promise<ChangeAttributeActiveStatusServiceOutputDTO>;
  DeActiveProductMaterial: (
    id: number,
  ) => Promise<ChangeAttributeActiveStatusServiceOutputDTO>;

  ActiveProductUnit: (
    id: number,
  ) => Promise<ChangeAttributeActiveStatusServiceOutputDTO>;
  DeActiveProductUnit: (
    id: number,
  ) => Promise<ChangeAttributeActiveStatusServiceOutputDTO>;

  ActiveProductSizeUnit: (
    id: number,
  ) => Promise<ChangeAttributeActiveStatusServiceOutputDTO>;
  DeActiveProductSizeUnit: (
    id: number,
  ) => Promise<ChangeAttributeActiveStatusServiceOutputDTO>;

  ActiveProductType: (
    id: number,
  ) => Promise<ChangeAttributeActiveStatusServiceOutputDTO>;
  DeActiveProductType: (
    id: number,
  ) => Promise<ChangeAttributeActiveStatusServiceOutputDTO>;

  ActiveServiceCostCategory: (
    id: number,
  ) => Promise<ChangeAttributeActiveStatusServiceOutputDTO>;
  DeActiveServiceCostCategory: (
    id: number,
  ) => Promise<ChangeAttributeActiveStatusServiceOutputDTO>;

  ActiveServiceCostCategoryCost: (
    id: number,
  ) => Promise<ChangeAttributeActiveStatusServiceOutputDTO>;
  DeActiveServiceCostCategoryCost: (
    id: number,
  ) => Promise<ChangeAttributeActiveStatusServiceOutputDTO>;
}
