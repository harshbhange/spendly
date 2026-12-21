import type { loginFromSchema } from "@/schemas/login.schema";
import type { registerFormSchema } from "@/schemas/register.schema"
import type z from "zod"

export type RegisterFormType = z.infer<typeof registerFormSchema>

export type LogInFormType = z.infer<typeof loginFromSchema>

export interface UserInterFace {
    _id: string;
    name: string
    email: string
}
export type REGISTER_API_RESPONSE_TYPE = {
    success: boolean;
    message: string
    user: UserInterFace
}
export type login_API_RESPONSE_TYPE = {
    success: boolean;
    message: string
    user: UserInterFace
}