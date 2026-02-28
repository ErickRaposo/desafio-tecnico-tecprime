package com.erickraposo.jwt_login.dto.products;

public record ProductResponseDTO(
        Integer id,
        String name,
        String description,
        Float price,
        Integer stock,
        String image
) {}
