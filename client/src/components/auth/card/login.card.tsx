import React from 'react'
import LoginForm from '../forms/login.form'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function LoginCard() {
    return (
        <Card className="w-full max-w-md">
            <CardHeader className="text-center">
                <CardTitle className="text-2xl font-bold">Log in to your account</CardTitle>
                <CardDescription>
                    Start managing your money with Spendly.
                </CardDescription>
            </CardHeader>

            <CardContent>
                <LoginForm />
            </CardContent>
        </Card>
    )
}
