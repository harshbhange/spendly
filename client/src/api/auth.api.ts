import { axiosInstance } from "@/lib/axios"
import type {
  GET_USER_RESPONSE_TYPE,
  login_API_RESPONSE_TYPE,
  REGISTER_API_RESPONSE_TYPE,
  RegisterFormType,
} from "@/types"

type RegisterPayload = Omit<RegisterFormType, "confirmPassword">

export const registerAPI = async (
  data: RegisterPayload
): Promise<REGISTER_API_RESPONSE_TYPE> => {
  const response = await axiosInstance.post("/auth/register", { ...data })
  return response.data
}

type LogInPayload = Omit<RegisterPayload, "name">

export const loginAPI = async (
  data: LogInPayload
): Promise<login_API_RESPONSE_TYPE> => {
  const response = await axiosInstance.post("/auth/log-in", { ...data })
  return response.data
}

export const getMeAPI = async (): Promise<GET_USER_RESPONSE_TYPE> => {
  const response = await axiosInstance.get("/auth/me")
  return response.data
}

export const logoutAPI = async () => {
  const response = await axiosInstance.get("/auth/log-out")
  return response.data
}
