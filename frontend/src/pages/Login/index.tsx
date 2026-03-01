import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link, useNavigate } from "react-router-dom";

export function Login() {
    const navigate = useNavigate()

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl">Login</CardTitle>
                </CardHeader>

                <form>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                type="email"
                                id="email"
                                name="email"
                                required
                                placeholder="seu@email.com"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password">Senha</Label>
                            <Input
                                type="password"
                                id="password"
                                name="password"
                                required
                                placeholder="••••••••"
                            />
                        </div>
                    </CardContent>

                    <CardFooter className="flex flex-col gap-4 mt-4">
                        <Button
                            type="submit"
                            className="w-full"
                            size="lg"
                        >
                            Entrar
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