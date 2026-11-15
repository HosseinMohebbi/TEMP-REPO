import type { ApiResponse } from "@/Application/Repos/Models/ApiResponse";
import type { DeleteFileResponse } from "@/Application/Repos/IO/Models/Responses/DeleteFileResponse";
import type { UploadFileResponse } from "@/Application/Repos/IO/Models/Responses/UploadFileResponse";
import type { UploadFileServiceOutputDTO } from "../DTOs/Output/UploadFileServiceOutputDTO";

export type IoMediaKind = "image" | "video" | "file";

function mapUpload(data: UploadFileResponse): UploadFileServiceOutputDTO {
  return {
    Id: data.id,
    Name: data.name ?? "",
    Path: data.path ?? "",
    Extension: data.extention ?? "",
    ContentType: data.contentType ?? "",
    FileSize: data.fileSize,
  };
}

export class FileIOService {
  Upload = async (
    kind: IoMediaKind,
    file: File,
  ): Promise<UploadFileServiceOutputDTO> => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch(`/api/io/upload/${kind}`, {
      method: "POST",
      credentials: "same-origin",
      body: formData,
    });

    const payload: ApiResponse<UploadFileResponse> = await response.json();

    if (
      !response.ok ||
      payload.statusCode !== 200 ||
      !payload.data?.id
    ) {
      throw new Error(payload.errors?.[0] ?? "آپلود فایل ناموفق بود.");
    }

    return mapUpload(payload.data);
  };

  GetUrl = (kind: IoMediaKind, id: number): string => `/api/io/${kind}/${id}`;

  Delete = async (kind: IoMediaKind, id: number): Promise<boolean> => {
    const response = await fetch(`/api/io/${kind}/${id}`, {
      method: "DELETE",
      credentials: "same-origin",
    });

    const payload: ApiResponse<DeleteFileResponse> = await response.json();

    if (!response.ok || payload.statusCode !== 200) {
      throw new Error(payload.errors?.[0] ?? "حذف فایل ناموفق بود.");
    }

    return Boolean(payload.data?.isDeleted);
  };
}
