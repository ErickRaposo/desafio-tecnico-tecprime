import type { RegisterOrderData } from "@/interfaces/order"
import { api } from "@/services/api"
import { useMutation } from "@tanstack/react-query"

const registerOrder = async ({ name, email, address, paymentMethod, orderItems }: RegisterOrderData) => {
    return await api.post("/orders", {
        name,
        email,
        address,
        payment_method: paymentMethod,
        order_items: orderItems.map(item => ({...item, product_id: item.productId}))
    })
}

export function useRegisterOrder() {
    const mutate = useMutation({
        mutationFn: registerOrder
    })

    return mutate
}