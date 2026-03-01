import { createContext, useContext, useEffect, useState, type ReactNode } from "react"

type CartItem = {
    id: number
    name: string
    price: number
    quantity: number
    image: string
}

type CartContextType = {
    cart: CartItem[]
    addToCart: (product: Omit<CartItem, "quantity">) => void
    removeFromCart: (id: number) => void
    clearCart: () => void
    getTotalItems: () => number
    getTotalPrice: () => number
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
    const [cart, setCart] = useState<CartItem[]>(() => {
        const stored = localStorage.getItem("cart")
        return stored ? JSON.parse(stored) : []
    })

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);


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

    function removeFromCart(id: number) {
        setCart(prev => prev.filter(item => item.id !== id));
    }

    function clearCart() {
        setCart([])
    }

    function getTotalItems() {
        return cart.reduce((total, item) => total + item.quantity, 0)
    }

    function getTotalPrice() {
        return cart.reduce((total, item) => total + item.price * item.quantity, 0)
    }

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, getTotalItems, getTotalPrice }}>
            {children}
        </CartContext.Provider>
    )
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) throw new Error("useCart must be used inside CartProvider");
    return context;
}