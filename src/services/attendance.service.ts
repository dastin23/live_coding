import api from "../api/axios";

export interface AttendanceRequest {
  photo: File;
  latitude: number;
  longitude: number;
}

export interface AttendanceResponse {
  success: boolean;
  message: string;
  inside: boolean;
  distance: number;
}

export const checkIn = async (
  payload: AttendanceRequest
): Promise<AttendanceResponse> => {
  const formData = new FormData();

  formData.append("photo", payload.photo);
  formData.append("latitude", payload.latitude.toString());
  formData.append("longitude", payload.longitude.toString());

  const response = await api.post<AttendanceResponse>(
    "/attendance/check-in",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

export async function history(){

    const response = await api.get(
        "/attendance/history"
    );

    return response.data;

}