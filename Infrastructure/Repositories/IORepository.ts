import { IIORepository } from "@/Application/Repos/IO/Interface/IIORepository";
import { DeleteFileResponse } from "@/Application/Repos/IO/Models/Responses/DeleteFileResponse";
import { UploadFileResponse } from "@/Application/Repos/IO/Models/Responses/UploadFileResponse";
import { ApiResponse } from "@/Application/Repos/Models/ApiResponse";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";

export class IORepository implements IIORepository {
  constructor(private readonly _http: IHttpMethod) {}

  private upload = async (
    path: string,
    file: File,
  ): Promise<UploadFileResponse> => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await this._http.Fetch(
      `${process.env.NEXT_PUBLIC_API_URL}${path}`,
      {
        method: "POST",
        body: formData,
      },
    );

    const payload: ApiResponse<UploadFileResponse> = await response.json();
    return payload.data;
  };

  private delete = async (path: string): Promise<DeleteFileResponse> => {
    const response = await this._http.Fetch(
      `${process.env.NEXT_PUBLIC_API_URL}${path}`,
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
      `${process.env.NEXT_PUBLIC_API_URL}/api/IO/getimage/${id}`,
    );
    return response.blob();
  };

  GetVideo = async (id: number): Promise<Blob> => {
    const response = await this._http.Fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/IO/getvideo/${id}`,
    );
    return response.blob();
  };

  GetFile = async (id: number): Promise<Blob> => {
    const response = await this._http.Fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/IO/getfile/${id}`,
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
