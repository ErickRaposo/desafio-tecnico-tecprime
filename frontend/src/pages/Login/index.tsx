import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/AuthContext";
import type { LoginData } from "@/interfaces/auth";
import axios from "axios";
import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";

export function Login() {
    const auth = useAuth()

    const location = useLocation()
    const from = location.state?.from?.pathname || "/";

    const navigate = useNavigate()
    const [errors, setErrors] = useState<Record<string, string>>({})
    const [isLoading, setIsLoading] = useState(false)

    const [formData, setFormData] = useState<LoginData>({
        email: '',
        password: '',
    })

    function validate() {
        const newErrors: Record<string, string> = {}

        if (!formData.email.trim()) {
            newErrors.email = 'Email é obrigatório'
        }

        if (!formData.password) {
            newErrors.password = 'Senha é obrigatória'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    function handleChange(field: string, value: string) {
        setFormData(prev => ({ ...prev, [field]: value }))
        if (errors[field]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[field];
                return newErrors;
            });
        }
    }

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event?.preventDefault()

        if (!validate()) return

        setIsLoading(true)

        try {
            await auth?.handleLogin(formData)
            toast.success("Login realizado com sucesso!")
        } catch (error) {
            if (axios.isAxiosError(error)) {
                if (error.response?.status == 401) {
                    toast.error("Credenciais inválidas!")
                } else {
                    toast.error("Ops! Algo deu errado")
                }
            }
        } finally {
            setIsLoading(false)
        }
    }

    if (auth?.authenticated) {
        return <Navigate to={from} replace />
    }

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl">Login</CardTitle>
                </CardHeader>

                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                type="text"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={(e) => handleChange('email', e.target.value)}
                                className={`${errors.email ? 'border-red-500' : ''}`}
                                placeholder="seu@email.com"
                            />
                            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password">Senha</Label>
                            <Input
                                type="password"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={(e) => handleChange('password', e.target.value)}
                                className={`${errors.password ? 'border-red-500' : ''}`}
                                placeholder="••••••••"
                            />
                            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
                        </div>
                    </CardContent>

                    <CardFooter className="flex flex-col gap-4 mt-4">
                        <Button
                            type="submit"
                            className="w-full bg-sky-700 hover:bg-sky-900"
                            disabled={isLoading}
                            size="lg"
                        >
                            {isLoading ? "Entrando..." : "Entrar"}
                        </Button>

                        <p className="text-sm text-center text-gray-600">
                            Não tem uma conta?{' '}
                            <Link
                                to="/register"
                                className="text-blue-600 hover:underline"
                            >
                                Criar conta
                            </Link>
                        </p>

                        <Button
                            type="button"
                            variant="ghost"
                            onClick={() => navigate('/')}
                            className="w-full"
                        >
                            Voltar para produtos
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    )
}