import { CreateCategoryRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateCategoryRequest";
import { CreateNewPriceForServiceCostCategoryRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateNewPriceForServiceCostCategoryRequest";
import { CreateProductBrandRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateProductBrandRequest";
import { CreateProductColorRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateProductColorRequest";
import { CreateProductMainCategoryRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateProductMainCategoryRequest";
import { CreateProductMaterialRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateProductMaterialRequest";
import { CreateProductSubCategoryRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateProductSubCategoryRequest";
import { CreateProductUnitRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateProductUnitRequest";
import { CreateServiceCostCategoryRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateServiceCostCategoryRequest";
import { GetServiceCostCategoryPriceListRequest } from "@/Application/Repos/Attributes/Models/Requests/GetServiceCostCategoryPriceListRequest";
import { UpdateProductBrandRequest } from "@/Application/Repos/Attributes/Models/Requests/UpdateProductBrandRequest";
import { UpdateProductColorRequest } from "@/Application/Repos/Attributes/Models/Requests/UpdateProductColorRequest";
import { UpdateProductMaterialRequest } from "@/Application/Repos/Attributes/Models/Requests/UpdateProductMaterialRequest";
import { UpdateProductSubCategoryRequest } from "@/Application/Repos/Attributes/Models/Requests/UpdateProductSubCategoryRequest";
import { AddAllMaterialsToSubCategoryResponse } from "@/Application/Repos/Attributes/Models/Responses/AddAllMaterialsToSubCategoryResponse";
import { CreateCategoryResponse } from "@/Application/Repos/Attributes/Models/Responses/CreateCategoryResponse";
import { CreateNewPriceForServiceCostCategoryResponse } from "@/Application/Repos/Attributes/Models/Responses/CreateNewPriceForServiceCostCategoryResponse";
import { CreateProductMainCategoryResponse } from "@/Application/Repos/Attributes/Models/Responses/CreateProductMainCategoryResponse";
import { CreateProductSubCategoryResponse } from "@/Application/Repos/Attributes/Models/Responses/CreateProductSubCategoryResponse";
import { CreateProductUnitResponse } from "@/Application/Repos/Attributes/Models/Responses/CreateProductUnitResponse";
import { GetCategoriesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetCategoriesResponse";
import { GetProductBrandsResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductBrandsResponse";
import { GetProductColorsResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductColorsResponse";
import { GetProductMainCategoriesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductMainCategoriesResponse";
import { GetProductMaterialsResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductMaterialsResponse";
import { GetProductSizeUnitsResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductSizeUnitsResponse";
import { GetProductSubCategoriesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductSubCategoriesResponse";
import { GetProductUnitsResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductUnitsResponse";
import { GetProviderTypesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProviderTypesResponse";
import { GetServiceCostCategoriesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetServiceCostCategoriesResponse";
import { GetServiceCostCategoryPriceListResponse } from "@/Application/Repos/Attributes/Models/Responses/GetServiceCostCategoryPriceListResponse";

export interface IAttributesRepository {
  GetCategories: () => Promise<GetCategoriesResponse[]>;
  CreateCategory: (
    request: CreateCategoryRequest,
  ) => Promise<CreateCategoryResponse>;
  GetProviderTypes: () => Promise<GetProviderTypesResponse[]>;

  GetProductMainCategories: () => Promise<GetProductMainCategoriesResponse[]>;
  CreateProductMainCategory: (
    request: CreateProductMainCategoryRequest,
  ) => Promise<CreateProductMainCategoryResponse>;

  GetProductUnits: () => Promise<GetProductUnitsResponse[]>;
  CreateProductUnit: (
    request: CreateProductUnitRequest,
  ) => Promise<CreateProductUnitResponse>;

  GetProductColors: () => Promise<GetProductColorsResponse[]>;
  CreateProductColor: (request: CreateProductColorRequest) => Promise<void>;
  UpdateProductColor: (
    id: number,
    request: UpdateProductColorRequest,
  ) => Promise<void>;

  GetProductSizeUnits: () => Promise<GetProductSizeUnitsResponse[]>;

  GetProductSubCategories: (
    productCategoryId?: number,
  ) => Promise<GetProductSubCategoriesResponse[]>;
  CreateProductSubCategory: (
    request: CreateProductSubCategoryRequest,
  ) => Promise<CreateProductSubCategoryResponse>;
  UpdateProductSubCategory: (
    id: number,
    request: UpdateProductSubCategoryRequest,
  ) => Promise<void>;

  GetProductBrands: (subCategoryId: number) => Promise<GetProductBrandsResponse[]>;
  CreateProductBrand: (request: CreateProductBrandRequest) => Promise<void>;
  UpdateProductBrand: (
    id: number,
    request: UpdateProductBrandRequest,
  ) => Promise<void>;

  GetProductMaterials: (
    subCategoryId: number,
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

  GetServiceCostCategories: () => Promise<GetServiceCostCategoriesResponse[]>;
  CreateServiceCostCategory: (
    request: CreateServiceCostCategoryRequest,
  ) => Promise<void>;
  CreateNewPriceForServiceCostCategory: (
    id: number,
    request: CreateNewPriceForServiceCostCategoryRequest,
  ) => Promise<CreateNewPriceForServiceCostCategoryResponse>;
  GetServiceCostCategoryPriceList: (
    request: GetServiceCostCategoryPriceListRequest,
  ) => Promise<GetServiceCostCategoryPriceListResponse>;
}
