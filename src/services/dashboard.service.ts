import api from "../api/axios";

export async function dashboard(){

    const response = await api.get(
        "/dashboard"
    );

    return response.data;

}