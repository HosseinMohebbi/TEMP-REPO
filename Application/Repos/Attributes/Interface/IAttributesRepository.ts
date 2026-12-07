import { CreateCategoryRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateCategoryRequest";
import { CreateNewPriceForServiceCostCategoryRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateNewPriceForServiceCostCategoryRequest";
import { CreateProductBrandRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateProductBrandRequest";
import { CreateProductColorRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateProductColorRequest";
import { CreateProductMainCategoryRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateProductMainCategoryRequest";
import { CreateProductMaterialRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateProductMaterialRequest";
import { CreateProductSizeUnitRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateProductSizeUnitRequest";
import { CreateProductSubCategoryRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateProductSubCategoryRequest";
import { CreateProductTypeRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateProductTypeRequest";
import { CreateProductUnitRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateProductUnitRequest";
import { CreateServiceCostCategoryRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateServiceCostCategoryRequest";
import { GetServiceCostCategoryPriceListRequest } from "@/Application/Repos/Attributes/Models/Requests/GetServiceCostCategoryPriceListRequest";
import { UpdateProductBrandRequest } from "@/Application/Repos/Attributes/Models/Requests/UpdateProductBrandRequest";
import { UpdateProductColorRequest } from "@/Application/Repos/Attributes/Models/Requests/UpdateProductColorRequest";
import { UpdateProductMaterialRequest } from "@/Application/Repos/Attributes/Models/Requests/UpdateProductMaterialRequest";
import { UpdateProductSizeUnitRequest } from "@/Application/Repos/Attributes/Models/Requests/UpdateProductSizeUnitRequest";
import { UpdateProductSubCategoryRequest } from "@/Application/Repos/Attributes/Models/Requests/UpdateProductSubCategoryRequest";
import { UpdateProductTypeRequest } from "@/Application/Repos/Attributes/Models/Requests/UpdateProductTypeRequest";
import { UpdateServiceCostCategoryRequest } from "@/Application/Repos/Attributes/Models/Requests/UpdateServiceCostCategoryRequest";
import { AddAllMaterialsToSubCategoryResponse } from "@/Application/Repos/Attributes/Models/Responses/AddAllMaterialsToSubCategoryResponse";
import { ChangeAttributeStatusResponse } from "@/Application/Repos/Attributes/Models/Responses/ChangeAttributeStatusResponse";
import { CreateCategoryResponse } from "@/Application/Repos/Attributes/Models/Responses/CreateCategoryResponse";
import { HardDeleteAttributeResponse } from "@/Application/Repos/Attributes/Models/Responses/HardDeleteAttributeResponse";
import { CreateNewPriceForServiceCostCategoryResponse } from "@/Application/Repos/Attributes/Models/Responses/CreateNewPriceForServiceCostCategoryResponse";
import { CreateProductMainCategoryResponse } from "@/Application/Repos/Attributes/Models/Responses/CreateProductMainCategoryResponse";
import { CreateProductSizeUnitResponse } from "@/Application/Repos/Attributes/Models/Responses/CreateProductSizeUnitResponse";
import { CreateProductSubCategoryResponse } from "@/Application/Repos/Attributes/Models/Responses/CreateProductSubCategoryResponse";
import { CreateProductTypeResponse } from "@/Application/Repos/Attributes/Models/Responses/CreateProductTypeResponse";
import { CreateProductUnitResponse } from "@/Application/Repos/Attributes/Models/Responses/CreateProductUnitResponse";
import { GetCategoriesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetCategoriesResponse";
import { GetProductBrandsResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductBrandsResponse";
import { GetProductColorsResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductColorsResponse";
import { GetProductMainCategoriesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductMainCategoriesResponse";
import { GetProductMaterialsResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductMaterialsResponse";
import { GetProductSizeUnitsResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductSizeUnitsResponse";
import { GetProductSubCategoriesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductSubCategoriesResponse";
import { GetProductTypesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductTypesResponse";
import { GetProductUnitsResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductUnitsResponse";
import { GetProviderTypesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProviderTypesResponse";
import { GetServiceCostCategoriesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetServiceCostCategoriesResponse";
import { GetServiceCostCategoryPriceListResponse } from "@/Application/Repos/Attributes/Models/Responses/GetServiceCostCategoryPriceListResponse";
import { UpdateProductSizeUnitResponse } from "@/Application/Repos/Attributes/Models/Responses/UpdateProductSizeUnitResponse";
import { UpdateProductTypeResponse } from "@/Application/Repos/Attributes/Models/Responses/UpdateProductTypeResponse";
import { UpdateServiceCostCategoryResponse } from "@/Application/Repos/Attributes/Models/Responses/UpdateServiceCostCategoryResponse";

export interface IAttributesRepository {
  GetCategories: (isActive?: boolean) => Promise<GetCategoriesResponse[]>;
  CreateCategory: (
    request: CreateCategoryRequest,
  ) => Promise<CreateCategoryResponse>;
  ActiveCategory: (id: number) => Promise<ChangeAttributeStatusResponse>;
  DeActiveCategory: (id: number) => Promise<ChangeAttributeStatusResponse>;
  DeleteCategory: (id: number) => Promise<HardDeleteAttributeResponse>;

  GetProviderTypes: () => Promise<GetProviderTypesResponse[]>;

  GetProductMainCategories: (
    isActive?: boolean,
  ) => Promise<GetProductMainCategoriesResponse[]>;
  CreateProductMainCategory: (
    request: CreateProductMainCategoryRequest,
  ) => Promise<CreateProductMainCategoryResponse>;
  ActiveProductMainCategory: (
    id: number,
  ) => Promise<ChangeAttributeStatusResponse>;
  DeActiveProductMainCategory: (
    id: number,
  ) => Promise<ChangeAttributeStatusResponse>;
  DeleteProductMainCategory: (
    id: number,
  ) => Promise<HardDeleteAttributeResponse>;

  GetProductUnits: (isActive?: boolean) => Promise<GetProductUnitsResponse[]>;
  CreateProductUnit: (
    request: CreateProductUnitRequest,
  ) => Promise<CreateProductUnitResponse>;
  ActiveProductUnit: (id: number) => Promise<ChangeAttributeStatusResponse>;
  DeActiveProductUnit: (id: number) => Promise<ChangeAttributeStatusResponse>;
  DeleteProductUnit: (id: number) => Promise<HardDeleteAttributeResponse>;

  GetProductColors: (isActive?: boolean) => Promise<GetProductColorsResponse[]>;
  CreateProductColor: (request: CreateProductColorRequest) => Promise<void>;
  UpdateProductColor: (
    id: number,
    request: UpdateProductColorRequest,
  ) => Promise<void>;
  ActiveProductColor: (id: number) => Promise<ChangeAttributeStatusResponse>;
  DeActiveProductColor: (id: number) => Promise<ChangeAttributeStatusResponse>;
  DeleteProductColor: (id: number) => Promise<HardDeleteAttributeResponse>;

  GetProductSizeUnits: (
    isActive?: boolean,
  ) => Promise<GetProductSizeUnitsResponse[]>;
  CreateProductSizeUnit: (
    request: CreateProductSizeUnitRequest,
  ) => Promise<CreateProductSizeUnitResponse>;
  UpdateProductSizeUnit: (
    id: number,
    request: UpdateProductSizeUnitRequest,
  ) => Promise<UpdateProductSizeUnitResponse>;
  ActiveProductSizeUnit: (id: number) => Promise<ChangeAttributeStatusResponse>;
  DeActiveProductSizeUnit: (
    id: number,
  ) => Promise<ChangeAttributeStatusResponse>;
  DeleteProductSizeUnit: (id: number) => Promise<HardDeleteAttributeResponse>;

  GetProductTypes: (
    subCategoryId: number,
    isActive?: boolean,
  ) => Promise<GetProductTypesResponse[]>;
  CreateProductType: (
    request: CreateProductTypeRequest,
  ) => Promise<CreateProductTypeResponse>;
  UpdateProductType: (
    id: number,
    request: UpdateProductTypeRequest,
  ) => Promise<UpdateProductTypeResponse>;
  ActiveProductType: (id: number) => Promise<ChangeAttributeStatusResponse>;
  DeActiveProductType: (id: number) => Promise<ChangeAttributeStatusResponse>;
  DeleteProductType: (id: number) => Promise<HardDeleteAttributeResponse>;

  GetProductSubCategories: (
    productCategoryId?: number,
    isActive?: boolean,
  ) => Promise<GetProductSubCategoriesResponse[]>;
  CreateProductSubCategory: (
    request: CreateProductSubCategoryRequest,
  ) => Promise<CreateProductSubCategoryResponse>;
  UpdateProductSubCategory: (
    id: number,
    request: UpdateProductSubCategoryRequest,
  ) => Promise<void>;
  ActiveProductSubCategory: (
    id: number,
  ) => Promise<ChangeAttributeStatusResponse>;
  DeActiveProductSubCategory: (
    id: number,
  ) => Promise<ChangeAttributeStatusResponse>;
  DeleteProductSubCategory: (
    id: number,
  ) => Promise<HardDeleteAttributeResponse>;

  GetProductBrands: (
    subCategoryId: number,
    isActive?: boolean,
  ) => Promise<GetProductBrandsResponse[]>;
  CreateProductBrand: (request: CreateProductBrandRequest) => Promise<void>;
  UpdateProductBrand: (
    id: number,
    request: UpdateProductBrandRequest,
  ) => Promise<void>;
  ActiveProductBrand: (id: number) => Promise<ChangeAttributeStatusResponse>;
  DeActiveProductBrand: (id: number) => Promise<ChangeAttributeStatusResponse>;
  DeleteProductBrand: (id: number) => Promise<HardDeleteAttributeResponse>;

  GetProductMaterials: (
    subCategoryId: number,
    isActive?: boolean,
  ) => Promise<GetProductMaterialsResponse[]>;
  CreateProductMaterial: (
    request: CreateProductMaterialRequest,
  ) => Promise<void>;
  UpdateProductMaterial: (
    id: number,
    request: UpdateProductMaterialRequest,
  ) => Promise<void>;
  AddAllMaterialsToSubCategory: (
    subCategoryId: number,
  ) => Promise<AddAllMaterialsToSubCategoryResponse>;
  ActiveProductMaterial: (id: number) => Promise<ChangeAttributeStatusResponse>;
  DeActiveProductMaterial: (
    id: number,
  ) => Promise<ChangeAttributeStatusResponse>;
  DeleteProductMaterial: (id: number) => Promise<HardDeleteAttributeResponse>;

  GetServiceCostCategories: (
    isActive?: boolean,
  ) => Promise<GetServiceCostCategoriesResponse[]>;
  CreateServiceCostCategory: (
    request: CreateServiceCostCategoryRequest,
  ) => Promise<void>;
  UpdateServiceCostCategory: (
    id: number,
    request: UpdateServiceCostCategoryRequest,
  ) => Promise<UpdateServiceCostCategoryResponse>;
  CreateNewPriceForServiceCostCategory: (
    id: number,
    request: CreateNewPriceForServiceCostCategoryRequest,
  ) => Promise<CreateNewPriceForServiceCostCategoryResponse>;
  GetServiceCostCategoryPriceList: (
    request: GetServiceCostCategoryPriceListRequest,
  ) => Promise<GetServiceCostCategoryPriceListResponse>;
  ActiveServiceCostCategory: (
    id: number,
  ) => Promise<ChangeAttributeStatusResponse>;
  DeActiveServiceCostCategory: (
    id: number,
  ) => Promise<ChangeAttributeStatusResponse>;
  DeleteServiceCostCategory: (
    id: number,
  ) => Promise<HardDeleteAttributeResponse>;
  ActiveServiceCostCategoryCost: (
    id: number,
  ) => Promise<ChangeAttributeStatusResponse>;
  DeActiveServiceCostCategoryCost: (
    id: number,
  ) => Promise<ChangeAttributeStatusResponse>;
  DeleteServiceCostCategoryCost: (
    id: number,
  ) => Promise<HardDeleteAttributeResponse>;
}
