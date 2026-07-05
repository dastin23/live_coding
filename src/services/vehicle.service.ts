import api from "../api/axios";

export async function getVehicles() {
    const res = await api.get("/vehicles");
    return res.data;
}

export async function createVehicle(data: any) {
    const res = await api.post("/vehicles", data);
    return res.data;
}

export async function updateVehicle(id: number, data: any) {
    const res = await api.put(`/vehicles/${id}`, data);
    return res.data;
}

export async function deleteVehicle(id: number) {
    const res = await api.delete(`/vehicles/${id}`);
    return res.data;
}