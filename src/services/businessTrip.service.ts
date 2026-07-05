import api from "../api/axios";

export async function getBusinessTrips() {
    const response = await api.get("/business-trips");
    return response.data;
}

export async function createBusinessTrip(data: any) {
    const response = await api.post("/business-trips", data);
    return response.data;
}

export async function updateBusinessTrip(id: number, data: any) {
    const response = await api.put(`/business-trips/${id}`, data);
    return response.data;
}

export async function deleteBusinessTrip(id: number) {
    const response = await api.delete(`/business-trips/${id}`);
    return response.data;
}