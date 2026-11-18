import { CreateProductBrandRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateProductBrandRequest";
import { CreateProductColorRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateProductColorRequest";
import { CreateProductMaterialRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateProductMaterialRequest";
import { CreateProductSubCategoryRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateProductSubCategoryRequest";
import { CreateServiceCostCategoryRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateServiceCostCategoryRequest";
import { UpdateProductBrandRequest } from "@/Application/Repos/Attributes/Models/Requests/UpdateProductBrandRequest";
import { UpdateProductColorRequest } from "@/Application/Repos/Attributes/Models/Requests/UpdateProductColorRequest";
import { UpdateProductMaterialRequest } from "@/Application/Repos/Attributes/Models/Requests/UpdateProductMaterialRequest";
import { UpdateProductSubCategoryRequest } from "@/Application/Repos/Attributes/Models/Requests/UpdateProductSubCategoryRequest";
import { UpdateServiceCostCategoryRequest } from "@/Application/Repos/Attributes/Models/Requests/UpdateServiceCostCategoryRequest";
import { GetCategoriesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetCategoriesResponse";
import { GetProductBrandsResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductBrandsResponse";
import { GetProductColorsResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductColorsResponse";
import { GetProductMainCategoriesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductMainCategoriesResponse";
import { GetProductMaterialsResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductMaterialsResponse";
import { GetProductSubCategoriesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProductSubCategoriesResponse";
import { GetProviderTypesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetProviderTypesResponse";
import { GetServiceCostCategoriesResponse } from "@/Application/Repos/Attributes/Models/Responses/GetServiceCostCategoriesResponse";
import { CreateNewPriceForServiceCostCategoryRequest } from "@/Application/Repos/Attributes/Models/Requests/CreateNewPriceForServiceCostCategoryRequest";
import { GetServiceCostCategoryPriceListRequest } from "@/Application/Repos/Attributes/Models/Requests/GetServiceCostCategoryPriceListRequest";
import { CreateNewPriceForServiceCostCategoryResponse } from "@/Application/Repos/Attributes/Models/Responses/CreateNewPriceForServiceCostCategoryResponse";
import { GetServiceCostCategoryPriceListResponse } from "@/Application/Repos/Attributes/Models/Responses/GetServiceCostCategoryPriceListResponse";

export interface IAttributesRepository {
  GetCategories: () => Promise<GetCategoriesResponse[]>;
  GetProviderTypes: () => Promise<GetProviderTypesResponse[]>;

  GetProductMainCategories: () => Promise<GetProductMainCategoriesResponse[]>;
  GetProductColors: () => Promise<GetProductColorsResponse[]>;
  CreateProductColor: (request: CreateProductColorRequest) => Promise<void>;
  UpdateProductColor: (
    id: number,
    request: UpdateProductColorRequest,
  ) => Promise<void>;

  GetProductSubCategories: (
    productCategoryId?: number,
  ) => Promise<GetProductSubCategoriesResponse[]>;
  CreateProductSubCategory: (
    request: CreateProductSubCategoryRequest,
  ) => Promise<void>;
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

  GetServiceCostCategories: () => Promise<GetServiceCostCategoriesResponse[]>;
  CreateServiceCostCategory: (
    request: CreateServiceCostCategoryRequest,
  ) => Promise<void>;
  UpdateServiceCostCategory: (
    id: number,
    request: UpdateServiceCostCategoryRequest,
  ) => Promise<void>;
  GetServiceCostCategoryPriceList: (
    request: GetServiceCostCategoryPriceListRequest,
  ) => Promise<GetServiceCostCategoryPriceListResponse>;
  CreateNewPriceForServiceCostCategory: (
    id: number,
    request: CreateNewPriceForServiceCostCategoryRequest,
  ) => Promise<CreateNewPriceForServiceCostCategoryResponse>;
}
