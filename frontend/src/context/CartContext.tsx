import { createContext, useState, type ReactNode } from "react"

type CartItem = {
    id: number
    nome: string
    preco: number
    quantidade: number
}

type CartContextType = {
    cart: CartItem[]
    addToCart: (product: Omit<CartItem, "quantidade">) => void
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
    const [cart, setCart] = useState<CartItem[]>([])

    function addToCart(product: Omit<CartItem, "quantidade">) {
        setCart(list => {
            const existing = list.find(item => item.id == product.id)

            if (existing) {
                return list.map(
                    item => (
                        item.id == product.id
                            ? { ...item, quantidade: item.quantidade++ }
                            : item
                    )
                )
            }

            return [...list, { ...product, quantidade: 1 }]
        })
    }

    return (
        <CartContext.Provider value={{cart, addToCart}}>
            {children}
        </CartContext.Provider>
    )
}