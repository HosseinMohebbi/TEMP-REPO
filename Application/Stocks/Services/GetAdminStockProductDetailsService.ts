import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetAdminStockProductDetailsServiceInputDTO } from "../DTOs/Input/GetAdminStockProductDetailsServiceInputDTO";
import type { GetAdminStockProductDetailsServiceOutputDTO } from "../DTOs/Output/GetAdminStockProductDetailsServiceOutputDTO";
import type { IGetAdminStockProductDetailsService } from "../Interfaces/IGetAdminStockProductDetailsService";

const orDash = (value: string | null | undefined): string => {
  const trimmed = (value ?? "").trim();
  return trimmed.length > 0 ? trimmed : "—";
};

export class GetAdminStockProductDetailsService
  implements IGetAdminStockProductDetailsService
{
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetDetails = async (
    input: GetAdminStockProductDetailsServiceInputDTO,
  ): Promise<GetAdminStockProductDetailsServiceOutputDTO> => {
    if (!Number.isFinite(input.ProductId) || input.ProductId <= 0) {
      throw new Error("شناسه محصول نامعتبر است.");
    }

    const [inventory, product] = await Promise.all([
      this.repo.Product.GetInventory(input.ProductId),
      this.repo.Product.GetById(input.ProductId).catch(() => null),
    ]);

    const filesFromProduct = (product?.images ?? [])
      .filter((image) => Number.isFinite(image.fileId) && image.fileId > 0)
      .sort((a, b) => Number(b.isMain) - Number(a.isMain))
      .map((image) => ({ Id: image.fileId }));

    const barcodeFileId =
      inventory.barcodeFileId && inventory.barcodeFileId > 0
        ? inventory.barcodeFileId
        : product?.barcodeFileId && product.barcodeFileId > 0
          ? product.barcodeFileId
          : null;

    const files = filesFromProduct;

    const sizes = (inventory.sizes ?? []).filter(
      (size) => size.trim().length > 0,
    );

    return {
      productName: inventory.productName ?? "",
      productCode: inventory.productCode ?? "",
      barcodeFileId,
      MainCategory: inventory.categoryName ?? "",
      Subcategory: inventory.subCategoryName ?? "",
      SubCategoryType: inventory.categoryTypeName ?? "",
      Files: files,
      Items: [
        {
          title: "واحد کالا",
          value: orDash(inventory.productSizeUnit),
        },
        {
          title: "سایزها",
          value: sizes.length > 0 ? sizes : "—",
        },
        {
          title: "برند",
          value: orDash(inventory.brandName),
        },
        {
          title: "جنس",
          value: orDash(inventory.materialName ?? product?.material?.name),
        },
        {
          title: "گروه استفاده‌کننده",
          value: orDash(inventory.audienceTypeNAme),
        },
        {
          title: "رنگ / ترکیب رنگ",
          value:
            (inventory.variants ?? [])
              .map((variant) => variant.colorName?.trim())
              .filter((name): name is string => Boolean(name && name.length > 0))
              .filter((name, index, list) => list.indexOf(name) === index)
              .join("، ") || "—",
        },
        {
          title: "مدل",
          value: orDash(inventory.categoryTypeName),
        },
        {
          title: "رده هزینه خدمات",
          value: orDash(inventory.costCategoryGroupName),
        },
      ],
      Description: inventory.description ?? "",
      Details: inventory.detail ?? "",
    };
  };
}
