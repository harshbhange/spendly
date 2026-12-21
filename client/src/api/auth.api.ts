import { axiosInstance } from "@/lib/axios";
import type { login_API_RESPONSE_TYPE, REGISTER_API_RESPONSE_TYPE, RegisterFormType } from "@/types";

type RegisterPayload = Omit<RegisterFormType, "confirmPassword">;

export const registerAPI = async (data: RegisterPayload): Promise<REGISTER_API_RESPONSE_TYPE> => {
    const response = await axiosInstance.post("/auth/register", { ...data });
    return response.data;
};

type LogInPayload = Omit<RegisterPayload, "name">;

export const loginAPI = async (data: LogInPayload): Promise<login_API_RESPONSE_TYPE> => {
    const response = await axiosInstance.post("/auth/log-in", { ...data });
    return response.data;
};