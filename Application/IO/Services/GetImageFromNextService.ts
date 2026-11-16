import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetImageFromNextServiceInputDTO } from "../DTOs/Input/GetImageFromNextServiceInputDTO";
import type { GetImageFromNextServiceOutputDTO } from "../DTOs/Output/GetImageFromNextServiceOutputDTO";
import type { IGetImageFromNextService } from "../Interfaces/IGetImageFromNextService";

export class GetImageFromNextService implements IGetImageFromNextService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Get = async (
    input: GetImageFromNextServiceInputDTO,
  ): Promise<GetImageFromNextServiceOutputDTO> => {
    try {
      if (!Number.isFinite(input.FileId) || input.FileId <= 0) {
        return {
          Success: false,
          Message: "شناسه فایل نامعتبر است.",
          data: null,
        };
      }

      const blob = await this.repo.IO.GetImageFromNext(input.FileId);

      if (!blob || blob.size <= 0) {
        return {
          Success: false,
          Message: "دریافت تصویر ناموفق بود.",
          data: null,
        };
      }

      return {
        Success: true,
        Message: "تصویر با موفقیت دریافت شد.",
        data: {
          FileId: input.FileId,
          Blob: blob,
          ContentType: blob.type || "application/octet-stream",
          Url: URL.createObjectURL(blob),
        },
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error ? error.message : "دریافت تصویر ناموفق بود.",
        data: null,
      };
    }
  };
}
