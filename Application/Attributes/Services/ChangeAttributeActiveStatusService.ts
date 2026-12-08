import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { ChangeAttributeActiveStatusServiceOutputDTO } from "../DTOs/Output/ChangeAttributeActiveStatusServiceOutputDTO";
import type { IChangeAttributeActiveStatusService } from "../Interfaces/IChangeAttributeActiveStatusService";

export class ChangeAttributeActiveStatusService
  implements IChangeAttributeActiveStatusService
{
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  private changeStatus = async (
    action: () => Promise<unknown>,
    successMessage: string,
    fallbackMessage: string,
  ): Promise<ChangeAttributeActiveStatusServiceOutputDTO> => {
    try {
      await action();
      return {
        Success: true,
        Message: successMessage,
      };
    } catch (error) {
      return {
        Success: false,
        Message: error instanceof Error ? error.message : fallbackMessage,
      };
    }
  };

  ActiveCategory = (id: number) =>
    this.changeStatus(
      () => this.repo.Attributes.ActiveCategory(id),
      "دسته‌بندی با موفقیت فعال شد.",
      "فعال‌سازی دسته‌بندی ناموفق بود.",
    );

  DeActiveCategory = (id: number) =>
    this.changeStatus(
      () => this.repo.Attributes.DeActiveCategory(id),
      "دسته‌بندی با موفقیت غیرفعال شد.",
      "غیرفعال‌سازی دسته‌بندی ناموفق بود.",
    );

  ActiveProductMainCategory = (id: number) =>
    this.changeStatus(
      () => this.repo.Attributes.ActiveProductMainCategory(id),
      "دسته اصلی کالا با موفقیت فعال شد.",
      "فعال‌سازی دسته اصلی کالا ناموفق بود.",
    );

  DeActiveProductMainCategory = (id: number) =>
    this.changeStatus(
      () => this.repo.Attributes.DeActiveProductMainCategory(id),
      "دسته اصلی کالا با موفقیت غیرفعال شد.",
      "غیرفعال‌سازی دسته اصلی کالا ناموفق بود.",
    );

  ActiveProductSubCategory = (id: number) =>
    this.changeStatus(
      () => this.repo.Attributes.ActiveProductSubCategory(id),
      "زیردسته کالا با موفقیت فعال شد.",
      "فعال‌سازی زیردسته کالا ناموفق بود.",
    );

  DeActiveProductSubCategory = (id: number) =>
    this.changeStatus(
      () => this.repo.Attributes.DeActiveProductSubCategory(id),
      "زیردسته کالا با موفقیت غیرفعال شد.",
      "غیرفعال‌سازی زیردسته کالا ناموفق بود.",
    );

  ActiveProductColor = (id: number) =>
    this.changeStatus(
      () => this.repo.Attributes.ActiveProductColor(id),
      "رنگ با موفقیت فعال شد.",
      "فعال‌سازی رنگ ناموفق بود.",
    );

  DeActiveProductColor = (id: number) =>
    this.changeStatus(
      () => this.repo.Attributes.DeActiveProductColor(id),
      "رنگ با موفقیت غیرفعال شد.",
      "غیرفعال‌سازی رنگ ناموفق بود.",
    );

  ActiveProductBrand = (id: number) =>
    this.changeStatus(
      () => this.repo.Attributes.ActiveProductBrand(id),
      "برند با موفقیت فعال شد.",
      "فعال‌سازی برند ناموفق بود.",
    );

  DeActiveProductBrand = (id: number) =>
    this.changeStatus(
      () => this.repo.Attributes.DeActiveProductBrand(id),
      "برند با موفقیت غیرفعال شد.",
      "غیرفعال‌سازی برند ناموفق بود.",
    );

  ActiveProductMaterial = (id: number) =>
    this.changeStatus(
      () => this.repo.Attributes.ActiveProductMaterial(id),
      "جنس با موفقیت فعال شد.",
      "فعال‌سازی جنس ناموفق بود.",
    );

  DeActiveProductMaterial = (id: number) =>
    this.changeStatus(
      () => this.repo.Attributes.DeActiveProductMaterial(id),
      "جنس با موفقیت غیرفعال شد.",
      "غیرفعال‌سازی جنس ناموفق بود.",
    );

  ActiveProductUnit = (id: number) =>
    this.changeStatus(
      () => this.repo.Attributes.ActiveProductUnit(id),
      "واحد کالا با موفقیت فعال شد.",
      "فعال‌سازی واحد کالا ناموفق بود.",
    );

  DeActiveProductUnit = (id: number) =>
    this.changeStatus(
      () => this.repo.Attributes.DeActiveProductUnit(id),
      "واحد کالا با موفقیت غیرفعال شد.",
      "غیرفعال‌سازی واحد کالا ناموفق بود.",
    );

  ActiveProductSizeUnit = (id: number) =>
    this.changeStatus(
      () => this.repo.Attributes.ActiveProductSizeUnit(id),
      "سایز با موفقیت فعال شد.",
      "فعال‌سازی سایز ناموفق بود.",
    );

  DeActiveProductSizeUnit = (id: number) =>
    this.changeStatus(
      () => this.repo.Attributes.DeActiveProductSizeUnit(id),
      "سایز با موفقیت غیرفعال شد.",
      "غیرفعال‌سازی سایز ناموفق بود.",
    );

  ActiveProductType = (id: number) =>
    this.changeStatus(
      () => this.repo.Attributes.ActiveProductType(id),
      "نوع محصول با موفقیت فعال شد.",
      "فعال‌سازی نوع محصول ناموفق بود.",
    );

  DeActiveProductType = (id: number) =>
    this.changeStatus(
      () => this.repo.Attributes.DeActiveProductType(id),
      "نوع محصول با موفقیت غیرفعال شد.",
      "غیرفعال‌سازی نوع محصول ناموفق بود.",
    );

  ActiveServiceCostCategory = (id: number) =>
    this.changeStatus(
      () => this.repo.Attributes.ActiveServiceCostCategory(id),
      "تعرفه خدمات با موفقیت فعال شد.",
      "فعال‌سازی تعرفه خدمات ناموفق بود.",
    );

  DeActiveServiceCostCategory = (id: number) =>
    this.changeStatus(
      () => this.repo.Attributes.DeActiveServiceCostCategory(id),
      "تعرفه خدمات با موفقیت غیرفعال شد.",
      "غیرفعال‌سازی تعرفه خدمات ناموفق بود.",
    );

  ActiveServiceCostCategoryCost = (id: number) =>
    this.changeStatus(
      () => this.repo.Attributes.ActiveServiceCostCategoryCost(id),
      "قیمت تعرفه خدمات با موفقیت فعال شد.",
      "فعال‌سازی قیمت تعرفه خدمات ناموفق بود.",
    );

  DeActiveServiceCostCategoryCost = (id: number) =>
    this.changeStatus(
      () => this.repo.Attributes.DeActiveServiceCostCategoryCost(id),
      "قیمت تعرفه خدمات با موفقیت غیرفعال شد.",
      "غیرفعال‌سازی قیمت تعرفه خدمات ناموفق بود.",
    );
}
