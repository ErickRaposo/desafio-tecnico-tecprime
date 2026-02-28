package com.erickraposo.jwt_login.services;

import com.erickraposo.jwt_login.dto.external.ExternalProductDTO;
import com.erickraposo.jwt_login.dto.products.ProductResponseDTO;
import com.erickraposo.jwt_login.external.ExternalProductProvider;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Random;

@Service
@RequiredArgsConstructor
public class ProductService {
    private final Random random = new Random();
    private final ExternalProductProvider externalProductProvider;

    public List<ProductResponseDTO> getAllProducts() {
        List<ExternalProductDTO> products = externalProductProvider.getProducts();

        return products
                .stream()
                .map(product -> new ProductResponseDTO(
                        product.id(),
                        product.title(),
                        product.description(),
                        product.price(),
                        random.nextInt(3, 30),
                        product.image()
                )).toList();
    }

    public ExternalProductDTO getProductById(Integer productId) {
        return externalProductProvider.getProducts().stream()
                .filter(product -> product.id().equals(productId))
                .findFirst()
                .orElseThrow(() -> new IllegalArgumentException("Product not found"));
    }
}
