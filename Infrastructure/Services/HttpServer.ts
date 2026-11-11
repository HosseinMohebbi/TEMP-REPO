import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";

export class HttpServer implements IHttpMethod {
  Fetch = async (url: string, options?: RequestInit): Promise<Response> => {
    try {
      const response = await fetch(url, options);
      return response;
    } catch (error) {
      console.error("HTTP request failed:", error);
      throw error;
    }
  };
}
