export interface RegisterOrderData {
    name: string
    email: string
    address: string
    paymentMethod: "PIX" | "CARD" | "BOLETO"
    orderItems: RegisterOrderItemsData[]
}

export interface RegisterOrderItemsData {
    quantity: number
    productId: number
}
export interface RegisterOrderResponse {
    orderId: number
}