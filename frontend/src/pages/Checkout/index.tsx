import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useCart } from "@/context/CartContext";
import { useRegisterOrder } from "@/hooks/useOrder";
import type { RegisterOrderData } from "@/interfaces/order";
import { ArrowLeft, Trash2 } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export function Checkout() {
    const { cart, removeFromCart, clearCart, getTotalPrice } = useCart()

    const [errors, setErrors] = useState<Record<string, string>>({})
    const [isLoading, setIsLoading] = useState(false)

    const { mutate } = useRegisterOrder()

    const navigate = useNavigate()

    const [formData, setFormData] = useState<Omit<RegisterOrderData, "orderItems">>({
        name: '',
        email: '',
        address: '',
        paymentMethod: 'PIX'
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

        if (!formData.address.trim()) {
            newErrors.address = 'O endereço é obrigatório'
        }

        if (!formData.paymentMethod.trim()) {
            newErrors.paymentMethod = 'A forma de pagamento é obrigatória'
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

        mutate(
            {
                ...formData,
                orderItems: cart.map(item => ({
                    quantity: item.quantity,
                    productId: item.id
                }))
            },
            {
                onSuccess: (data) => {
                    toast.success(`Pedido ${data.orderId} realizado com sucesso!`)
                    clearCart()
                    navigate("/")
                },
                onError: () => {
                    toast.error('Ocorreu um erro ao processar o pedido.')
                }
            }
        )
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <header className="bg-white border-b">
                <div className="max-w-7xl mx-auto px-4 py-4">
                    <Button
                        variant="ghost"
                        onClick={() => navigate('/')}
                        className="gap-2"
                    >
                        <ArrowLeft className="size-4" />
                        Voltar para Produtos
                    </Button>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 py-8">
                <h1 className="text-3xl mb-8">Checkout</h1>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div>
                        <h2 className="text-2xl mb-4">Itens do Carrinho</h2>

                        {cart.length === 0 ? (
                            <Card className="p-8 text-center">
                                <p className="text-gray-500 text-lg mb-4">Seu carrinho está vazio</p>
                                <Button onClick={() => navigate('/')}>
                                    Ir às Compras
                                </Button>
                            </Card>
                        ) : (
                            <Card>
                                <CardContent className="p-0 divide-y">
                                    {cart.map((item) => (
                                        <div key={item.id} className="p-4 flex gap-4">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="size-20 object-cover rounded"
                                            />
                                            <div className="flex-1">
                                                <h3 className="text-lg">{item.name}</h3>
                                                <p className="text-gray-600 text-sm">Quantidade: {item.quantity}</p>
                                                <p className="text-green-600 mt-1">
                                                    R$ {(item.price * item.quantity).toFixed(2)}
                                                </p>
                                            </div>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => removeFromCart(item.id)}
                                            >
                                                <Trash2 className="size-4 text-red-600" />
                                            </Button>
                                        </div>
                                    ))}
                                </CardContent>

                                <CardFooter className="bg-gray-50 p-4">
                                    <div className="flex justify-between items-center w-full text-xl">
                                        <span>Total:</span>
                                        <span className="text-green-600">
                                            R$ {getTotalPrice().toFixed(2)}
                                        </span>
                                    </div>
                                </CardFooter>
                            </Card>
                        )}
                    </div>

                    <div>
                        <h2 className="text-2xl mb-4">Dados do Pedido</h2>

                        <Card>
                            <form onSubmit={handleSubmit}>
                                <CardContent className="pt-6 space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="nome">Nome Completo *</Label>
                                        <Input
                                            id="nome"
                                            name="nome"
                                            value={formData.name}
                                            onChange={(e) => handleChange('name', e.target.value)}
                                            className={`${errors.name ? 'border-red-500' : ''}`}
                                            placeholder="Digite seu nome"
                                        />
                                        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email *</Label>
                                        <Input
                                            type="email"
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
                                        <Label htmlFor="endereco">Endereço *</Label>
                                        <Textarea
                                            id="endereco"
                                            name="endereco"
                                            value={formData.address}
                                            onChange={(e) => handleChange('address', e.target.value)}
                                            className={`${errors.address ? 'border-red-500' : ''}`}
                                            rows={3}
                                            placeholder="Rua, número, complemento"
                                        />
                                        {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="formaPagamento">Forma de Pagamento *</Label>
                                        <Select
                                            value={formData.paymentMethod}
                                            onValueChange={(value) => handleChange('paymentMethod', value)}
                                        >
                                            <SelectTrigger
                                                className={`${errors.paymentMethod ? 'border-red-500' : ''}`}
                                                id="formaPagamento"
                                            >
                                                <SelectValue placeholder="Selecione" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="PIX">Pix</SelectItem>
                                                <SelectItem value="CARD">Cartão de Crédito</SelectItem>
                                                <SelectItem value="BOLETO">Boleto</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        {errors.paymentMethod && <p className="text-red-500 text-sm mt-1">{errors.paymentMethod}</p>}
                                    </div>
                                </CardContent>

                                <CardFooter>
                                    <Button
                                        type="submit"
                                        disabled={isLoading || cart.length === 0}
                                        className="w-full bg-sky-700 hover:bg-sky-900"
                                        size="lg"
                                    >
                                        {isLoading ? 'Processando...' : 'Finalizar Pedido'}
                                    </Button>
                                </CardFooter>
                            </form>
                        </Card>
                    </div>
                </div>
            </main>
        </div>
    )
}