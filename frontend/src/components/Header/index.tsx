import { useCart } from "@/context/CartContext";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { LogOut, ShoppingCart, User } from "lucide-react"
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";

export function Header() {
    const { getTotalItems } = useCart()
    const { user, authenticated, handleLogout } = useAuth()

    const navigate = useNavigate()

    return (
        <header className="bg-white border-b sticky top-0 z-10">
            <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
                <h1 className="text-2xl">Loja Online</h1>

                <div className="flex items-center gap-4">
                    {authenticated ? (
                        <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2 text-sm">
                                <User className="size-4" />
                                <span className="hidden sm:inline">{user?.name}</span>
                            </div>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={handleLogout}
                                className="gap-2"
                            >
                                <LogOut className="size-4" />
                                <span className="hidden sm:inline">Sair</span>
                            </Button>
                        </div>
                    ) : (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => navigate('/login')}
                        >
                            Entrar
                        </Button>
                    )}
                    <div className="flex items-center gap-2 relative">
                        <ShoppingCart className="size-6" />
                        {getTotalItems() > 0 && (
                            <Badge className="bg-sky-600 absolute -top-2 -right-2 size-6 rounded-full flex items-center justify-center p-0">
                                {getTotalItems()}
                            </Badge>
                        )}
                    </div>
                    <Button 
                        onClick={() => navigate('/checkout')}
                        className="bg-sky-600 hover:bg-sky-700"
                    >
                        Ir para Checkout
                    </Button>
                </div>
            </div>
        </header>
    )
}