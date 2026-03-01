import type { RegisterOrderData, RegisterOrderResponse } from "@/interfaces/order"
import { api } from "@/services/api"
import { useMutation } from "@tanstack/react-query"
import camelcaseKeys from "camelcase-keys"

const registerOrder = async ({ name, email, address, paymentMethod, orderItems }: RegisterOrderData) => {
    const { data } = await api.post<RegisterOrderResponse>("/orders", {
        name,
        email,
        address,
        payment_method: paymentMethod,
        order_items: orderItems.map(item => ({ ...item, product_id: item.productId }))
    })

    return camelcaseKeys(data, { deep: true }) as RegisterOrderResponse;
}

export function useRegisterOrder() {
    const mutate = useMutation({
        mutationFn: registerOrder
    })

    return mutate
}