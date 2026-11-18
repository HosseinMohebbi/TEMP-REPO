export interface GetAllCitiesResponse {
  id: number;
  name: string;
  provinceId: number;
  latitude: number | null;
  longitude: number | null;
}