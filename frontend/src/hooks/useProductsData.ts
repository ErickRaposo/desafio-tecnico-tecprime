import type { ProductData } from "@/interfaces/product";
import { api } from "@/services/api";
import { useQuery } from "@tanstack/react-query";
import camelcaseKeys from "camelcase-keys";

const fetchData = async () => {
    const response = await api.get<ProductData[]>("/products")
    return camelcaseKeys(response.data, { deep: true }) as ProductData[];
}

export function useProductsData() {
    const query = useQuery({
        queryFn: () => fetchData(),
        queryKey: ['product-data']
    })

    return query
}