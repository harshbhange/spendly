import z from "zod";

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{10,16}$/;

export const registerZodSchema = z.object({
    name: z.string().trim().min(2, "Name must be at least 2 characters"),
    email: z.string().trim().toLowerCase().pipe(z.email()),
    password: z
        .string()
        .regex(
            passwordRegex,
            "Password must contain uppercase, lowercase, number and special character"
        ),
});

export const loginZodSchema = z.object({
    email: z.string().trim().toLowerCase().pipe(z.email()),
    password: z.string().min(1, "Password is required"),
});
