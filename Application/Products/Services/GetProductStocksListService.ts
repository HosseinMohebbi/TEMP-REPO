import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetProductStocksListServiceInputDTO } from "../DTOs/Input/GetProductStocksListServiceInputDTO";
import type { GetProductStocksListServiceOutputDTO } from "../DTOs/Output/GetProductStocksListServiceOutputDTO";
import type { IGetProductStocksListService } from "../Interfaces/IGetProductStocksListService";

export class GetProductStocksListService implements IGetProductStocksListService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetByBarcode = async (
    input: GetProductStocksListServiceInputDTO,
  ): Promise<GetProductStocksListServiceOutputDTO> => {
    const barcode = input.ProductBarcode.trim();
    if (!barcode) {
      throw new Error("بارکد / کد کالا الزامی است.");
    }

    const response = await this.repo.Product.GetStocksList(barcode);

    return {
      ProductId: response.productId,
      ProductName: response.productName,
      ProductCode: response.productCode ?? null,
      Stocks: (response.stocks ?? []).map((item) => ({
        StockId: item.stockId,
        StockName: item.stockName,
        Address: item.address,
        Count: item.count,
      })),
    };
  };
}
