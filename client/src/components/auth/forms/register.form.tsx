import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { registerFormSchema } from "@/schemas/register.schema"
import type { RegisterFormType } from "@/types"
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { registerAPI } from "@/api/auth.api"
import { useState } from "react"
import { toast } from "react-toastify"
import axios from "axios"
import { Link, useNavigate } from "react-router"
import { Separator } from "@/components/ui/separator"

export function RegisterForm() {
    const form = useForm<RegisterFormType>({
        resolver: zodResolver(registerFormSchema),
        defaultValues: {
            name: "",
            email: "",
            password: "",
            confirmPassword: "",
        },
    })
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate()
    const onSubmit = async (data: RegisterFormType) => {
        try {
            setIsLoading(true);

            const { confirmPassword, ...payload } = data;
            const res = await registerAPI(payload);

            if (!res.success) {
                toast.error(res.message || "Registration failed");
                return;
            }

            toast.success(res.message || "Account created successfully!");
            navigate('/')
            form.reset()
            return
        } catch (error) {
            if (axios.isAxiosError(error)) {
                toast.error(
                    error.response?.data?.message || "Something went wrong"
                );
            } else {
                toast.error("Unexpected error occurred");
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {/* name */}
            <FieldGroup>
                <Controller
                    control={form.control}
                    name="name"
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor={field.name}>Full Name</FieldLabel>
                            <Input
                                autoComplete="name"
                                {...field}
                                id={field.name}

                                placeholder="John Doe"
                                aria-invalid={fieldState.invalid}
                            />
                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                        </Field>
                    )}
                />

                {/* email */}

                <Controller
                    control={form.control}
                    name="email"
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                            <Input
                                autoComplete="email"
                                {...field}
                                id={field.name}
                                type="email"
                                placeholder="Johndoe@email.com"
                                aria-invalid={fieldState.invalid}
                            />
                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                        </Field>
                    )}
                />

                {/* password */}

                <Controller
                    control={form.control}
                    name="password"
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                            <Input
                                autoComplete="new-password"
                                {...field}
                                id={field.name}
                                type="password"
                                placeholder="********"
                                aria-invalid={fieldState.invalid}
                            />
                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                        </Field>
                    )}
                />

                {/* confirmPassword */}

                <Controller
                    control={form.control}
                    name="confirmPassword"
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor={field.name}>Confirm Password</FieldLabel>
                            <Input
                                autoComplete="new-password"
                                {...field}
                                id={field.name}
                                type="password"
                                placeholder="********"
                                aria-invalid={fieldState.invalid}
                            />
                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                        </Field>
                    )}
                />
            </FieldGroup>

            <Button
                type="submit"
                className="w-full"
                disabled={isLoading}
            >
                {isLoading ? "Creating account..." : "Create account"}
            </Button>
            <Separator />
            <div className="flex flex-row gap-1 flex-wrap font-semibold justify-center">
                Already Registered With Spendly Pleas
                <Link className="text-blue-800 hover:text-blue-900" to={"/login"}>
                    Log In
                </Link>
            </div>
        </form>
    )
}
