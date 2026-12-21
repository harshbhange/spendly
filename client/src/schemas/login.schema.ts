import z from "zod";


const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{10,16}$/

export const loginFromSchema = z.object({
    email: z.string().trim().toLowerCase().pipe(z.email()),
    password: z
        .string()
        .regex(
            passwordRegex,
            "Password must contain uppercase, lowercase, number and special character"
        ),
})