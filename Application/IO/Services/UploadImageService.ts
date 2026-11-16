import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { UploadImageServiceInputDTO } from "../DTOs/Input/UploadImageServiceInputDTO";
import type { UploadImageServiceOutputDTO } from "../DTOs/Output/UploadImageServiceOutputDTO";
import type { IUploadImageService } from "../Interfaces/IUploadImageService";

export class UploadImageService implements IUploadImageService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Upload = async (
    input: UploadImageServiceInputDTO,
  ): Promise<UploadImageServiceOutputDTO> => {
    try {
      if (!input.File) {
        return {
          Success: false,
          Message: "فایل ارسال نشده است.",
          data: null,
        };
      }

      if (!input.File.type.startsWith("image/")) {
        return {
          Success: false,
          Message: "فقط فایل تصویری مجاز است.",
          data: null,
        };
      }

      const response = await this.repo.IO.UploadImage(input.File);

      if (!response?.id) {
        return {
          Success: false,
          Message: "آپلود تصویر ناموفق بود.",
          data: null,
        };
      }

      return {
        Success: true,
        Message: "تصویر با موفقیت آپلود شد.",
        data: {
          Id: response.id,
          Name: response.name ?? "",
          Path: response.path ?? "",
          Extension: response.extention ?? "",
          ContentType: response.contentType ?? "",
          FileSize: response.fileSize,
        },
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error ? error.message : "آپلود تصویر ناموفق بود.",
        data: null,
      };
    }
  };

  GetUrl = (id: number): string => UploadImageService.GetImageUrl(id);

  static GetImageUrl = (id: number): string => `/api/image?fileId=${id}`;
}
