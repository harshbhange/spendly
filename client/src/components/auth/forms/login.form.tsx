import { loginAPI } from '@/api/auth.api'
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { loginFromSchema } from '@/schemas/login.schema'
import type { LogInFormType } from '@/types'
import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router'
import { toast } from 'react-toastify'

export default function LoginForm() {

    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate()

    const form = useForm<LogInFormType>({
        resolver: zodResolver(loginFromSchema),
        defaultValues: {
            email: "",
            password: ""
        }
    })


    const onSubmit = async (data: LogInFormType) => {

        try {
            setIsLoading(true)
            const res = await loginAPI(data)
            if (!res.success) {
                toast.error(res.message || "Log in Failed")
            }
            toast.success(res.message || "Logged in successfully")
            navigate('/')
            form.reset()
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
    }

    return (
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FieldGroup>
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
                Don`t have account in Spendly Pleas
                <Link className="text-blue-800 hover:text-blue-900" to={"/register"}>
                    Register
                </Link>
                hear
            </div>

        </form>
    )
}
