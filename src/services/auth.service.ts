import api from "../api/axios";

export interface LoginRequest {
    username: string;
    password: string;
}

export interface LoginResponse {
    success: boolean;
    token: string;
    user: {
        id: number;
        username: string;
    };
}

export const login = async (
    payload: LoginRequest
): Promise<LoginResponse> => {

    const response = await api.post<LoginResponse>(
        "/login",
        payload
    );

    return response.data;
};