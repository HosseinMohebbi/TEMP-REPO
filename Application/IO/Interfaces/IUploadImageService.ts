import type { UploadImageServiceInputDTO } from "../DTOs/Input/UploadImageServiceInputDTO";
import type { UploadImageServiceOutputDTO } from "../DTOs/Output/UploadImageServiceOutputDTO";

export interface IUploadImageService {
  Upload: (
    input: UploadImageServiceInputDTO,
  ) => Promise<UploadImageServiceOutputDTO>;
}
