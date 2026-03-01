import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useCart } from "@/context/CartContext";
import { useProductsData } from "@/hooks/useProductsData";
import type { ProductData } from "@/interfaces/product";

export function Home() {
    const { data } = useProductsData()
      const { addToCart } = useCart()
    
      const products = data || []
    
      function handleAddToCart(product: ProductData) {
        addToCart(product)
      }
    

    return (
        <div>
            <Header />

            <main className="max-w-7xl mx-auto px-4 py-8">
                <h2 className="text-3xl mb-8">Produtos</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.map((product) => (
                        <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                            <CardHeader className="p-0">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-64 object-contain"
                                />
                            </CardHeader>
                            <CardContent className="p-4">
                                <CardTitle className="text-xl mb-2">{product.name}</CardTitle>
                                <p className="text-2xl text-green-600">
                                    R$ {product.price.toFixed(2)}
                                </p>
                            </CardContent>
                            <CardFooter className="p-4 pt-0">
                                <Button
                                    onClick={() => handleAddToCart(product)}
                                    className="w-full bg-sky-700 hover:bg-sky-900"
                                >
                                    Adicionar ao Carrinho
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </main>
        </div>
    )
}