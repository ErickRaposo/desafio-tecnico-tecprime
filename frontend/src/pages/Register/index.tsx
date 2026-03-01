import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/AuthContext";
import { UserPlus } from "lucide-react";
import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";

export function Register() {
    const auth = useAuth()
    const [errors, setErrors] = useState<Record<string, string>>({})
    const [isLoading, setIsLoading] = useState(false)

    const navigate = useNavigate()

    const location = useLocation()
    const from = location.state?.from?.pathname || "/";

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    })

    const validateEmail = (email: string) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function validate() {
        const newErrors: Record<string, string> = {}

        if (!formData.name.trim()) {
            newErrors.name = 'O nome é obrigatório'
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email é obrigatório';
        } else if (!validateEmail(formData.email)) {
            newErrors.email = 'Email inválido';
        }

        if (!formData.password) {
            newErrors.password = 'Senha é obrigatória'
        }

        if (!formData.confirmPassword) {
            newErrors.confirmPassword = 'Confirme sua senha';
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'As senhas não coincidem';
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
            })
        }
    }

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event?.preventDefault()

        if (!validate()) return

        setIsLoading(true)

        try {
            await auth?.handleSignup(formData)
            toast.success("Conta criada com sucesso!")
            navigate("/login")
        } catch (error) {
            toast.error("Erro ao criar conta!")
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
                    <div className="flex justify-center mb-4">
                        <div className="bg-green-100 p-3 rounded-full">
                            <UserPlus className="size-8 text-green-600" />
                        </div>
                    </div>
                    <CardTitle className="text-2xl">Criar conta</CardTitle>
                    <CardDescription>
                        Cadastre-se para finalizar sua compra
                    </CardDescription>
                </CardHeader>

                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Nome Completo</Label>
                            <Input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={(e) => handleChange('name', e.target.value)}
                                className={`${errors.name ? 'border-red-500' : ''}`}
                                placeholder="João Silva"
                            />
                            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                        </div>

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

                        <div className="space-y-2">
                            <Label htmlFor="confirmPassword">Confirmar Senha</Label>
                            <Input
                                type="password"
                                id="confirmPassword"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={(e) => handleChange('confirmPassword', e.target.value)}
                                className={`${errors.confirmPassword ? 'border-red-500' : ''}`}
                                placeholder="••••••••"
                            />
                            {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
                        </div>
                    </CardContent>

                    <CardFooter className="flex flex-col gap-4 mt-4">
                        <Button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-sky-700 hover:bg-sky-900"
                            size="lg"
                        >
                            {isLoading ? 'Criando conta...' : 'Criar conta'}
                        </Button>

                        <p className="text-sm text-center text-gray-600">
                            Já tem uma conta?{' '}
                            <Link
                                to="/login"
                                className="text-blue-600 hover:underline"
                            >
                                Fazer login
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