import { createContext, useContext, useState, type ReactNode } from "react"

type CartItem = {
    id: number
    name: string
    price: number
    quantity: number
}

type CartContextType = {
    cart: CartItem[]
    addToCart: (product: Omit<CartItem, "quantity">) => void
    getTotalItems: () => number
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
    const [cart, setCart] = useState<CartItem[]>([])

    function addToCart(product: Omit<CartItem, "quantity">) {
        setCart(list => {
            const existing = list.find(item => item.id == product.id)

            if (existing) {
                return list.map(
                    item => (
                        item.id == product.id
                            ? { ...item, quantity: item.quantity++ }
                            : item
                    )
                )
            }

            return [...list, { ...product, quantity: 1 }]
        })
    }

    function getTotalItems() {
        return cart.reduce((total, item) => total + item.quantity, 0)
    }

    return (
        <CartContext.Provider value={{ cart, addToCart, getTotalItems }}>
            {children}
        </CartContext.Provider>
    )
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) throw new Error("useCart must be used inside CartProvider");
    return context;
}