import { IIORepository } from "@/Application/Repos/IO/Interface/IIORepository";
import { DeleteFileResponse } from "@/Application/Repos/IO/Models/Responses/DeleteFileResponse";
import { UploadFileResponse } from "@/Application/Repos/IO/Models/Responses/UploadFileResponse";
import { ApiResponse } from "@/Application/Repos/Models/ApiResponse";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { backendUrl } from "@/Infrastructure/Config/backendUrl";

export class IORepository implements IIORepository {
  constructor(private readonly _http: IHttpMethod) {}

  private upload = async (
    path: string,
    file: File,
  ): Promise<UploadFileResponse> => {
    if (!file || file.size <= 0) {
      throw new Error("فایل ارسال نشده است.");
    }

    const formData = new FormData();
    formData.append("file", file, file.name);

    const response = await this._http.Fetch(backendUrl(path), {
      method: "POST",
      body: formData,
    });

    const payload: ApiResponse<UploadFileResponse> = await response.json();

    if (!response.ok || !payload.data?.id) {
      throw new Error(payload.errors?.[0] ?? "آپلود فایل ناموفق بود.");
    }

    return payload.data;
  };

  private delete = async (path: string): Promise<DeleteFileResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl(path)}`,
      {
        method: "DELETE",
      },
    );
    const payload: ApiResponse<DeleteFileResponse> = await response.json();
    return payload.data;
  };

  UploadImage = (file: File): Promise<UploadFileResponse> =>
    this.upload("/api/IO/uploadimage", file);

  UploadVideo = (file: File): Promise<UploadFileResponse> =>
    this.upload("/api/IO/uploadvideo", file);

  UploadFile = (file: File): Promise<UploadFileResponse> =>
    this.upload("/api/IO/uploadfile", file);

  GetImage = async (id: number): Promise<Blob> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/IO/getimage/${id}`)}`,
    );

    if (!response.ok) {
      throw new Error("دریافت تصویر ناموفق بود.");
    }

    return response.blob();
  };

  GetImageFromNext = async (id: number): Promise<Blob> => {
    if (!Number.isFinite(id) || id <= 0) {
      throw new Error("شناسه فایل نامعتبر است.");
    }

    const response = await fetch(`/api/image?fileId=${id}`, {
      method: "GET",
      credentials: "same-origin",
    });

    if (!response.ok) {
      throw new Error("دریافت تصویر ناموفق بود.");
    }

    return response.blob();
  };

  GetVideo = async (id: number): Promise<Blob> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/IO/getvideo/${id}`)}`,
    );
    return response.blob();
  };

  GetFile = async (id: number): Promise<Blob> => {
    const response = await this._http.Fetch(
      `${backendUrl(`/api/IO/getfile/${id}`)}`,
    );
    return response.blob();
  };

  DeleteImage = (id: number): Promise<DeleteFileResponse> =>
    this.delete(`/api/IO/deleteimage/${id}`);

  DeleteVideo = (id: number): Promise<DeleteFileResponse> =>
    this.delete(`/api/IO/deletevideo/${id}`);

  DeleteFile = (id: number): Promise<DeleteFileResponse> =>
    this.delete(`/api/IO/deletefile/${id}`);
}
