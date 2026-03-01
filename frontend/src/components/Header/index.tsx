import { useCart } from "@/context/CartContext";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { ShoppingCart } from "lucide-react"

export function Header() {
    const { getTotalItems } = useCart()

    return (
        <header className="bg-white border-b sticky top-0 z-10">
            <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
                <h1 className="text-2xl">Loja Online</h1>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 relative">
                        <ShoppingCart className="size-6" />
                        {getTotalItems() > 0 && (
                            <Badge className="bg-sky-600 absolute -top-2 -right-2 size-6 rounded-full flex items-center justify-center p-0">
                                {getTotalItems()}
                            </Badge>
                        )}
                    </div>
                    <Button className="bg-sky-600">
                        Ir para Checkout
                    </Button>
                </div>
            </div>
        </header>
    )
}