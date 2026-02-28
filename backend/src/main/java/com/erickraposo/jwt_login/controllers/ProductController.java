package com.erickraposo.jwt_login.controllers;

import com.erickraposo.jwt_login.dto.products.ProductResponseDTO;
import com.erickraposo.jwt_login.services.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/products")
@RequiredArgsConstructor
public class ProductController {
    private final ProductService productService;

    @GetMapping()
    public ResponseEntity<List<ProductResponseDTO>> getProducts() {
        List<ProductResponseDTO> productList = productService.getAllProducts();

        return ResponseEntity.ok(productList);
    }
}
