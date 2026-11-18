import { CreateProductRequest } from "@/Application/Repos/Product/Models/Requests/CreateProductRequest";
import { GetAllProductsRequest } from "@/Application/Repos/Product/Models/Requests/GetAllProductsRequest";
import { CreateProductResponse } from "@/Application/Repos/Product/Models/Responses/CreateProductResponse";
import { GetAllProductsResponse } from "@/Application/Repos/Product/Models/Responses/GetAllProductsResponse";
import { GetProductResponse } from "@/Application/Repos/Product/Models/Responses/GetProductResponse";

export interface IProductRepository {
  Create: (request: CreateProductRequest) => Promise<CreateProductResponse>;
  GetAll: (request?: GetAllProductsRequest) => Promise<GetAllProductsResponse>;
  GetById: (productId: number) => Promise<GetProductResponse>;
}
