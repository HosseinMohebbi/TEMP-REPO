import { DeleteFileResponse } from "@/Application/Repos/IO/Models/Responses/DeleteFileResponse";
import { UploadFileResponse } from "@/Application/Repos/IO/Models/Responses/UploadFileResponse";

export interface IIORepository {
  UploadImage: (file: File) => Promise<UploadFileResponse>;
  UploadVideo: (file: File) => Promise<UploadFileResponse>;
  UploadFile: (file: File) => Promise<UploadFileResponse>;
  GetImage: (id: number) => Promise<Blob>;
  GetImageFromNext: (id: number) => Promise<Blob>;
  GetVideo: (id: number) => Promise<Blob>;
  GetFile: (id: number) => Promise<Blob>;
  DeleteImage: (id: number) => Promise<DeleteFileResponse>;
  DeleteVideo: (id: number) => Promise<DeleteFileResponse>;
  DeleteFile: (id: number) => Promise<DeleteFileResponse>;
}
