package com.erickraposo.jwt_login.dto.products;

import java.math.BigDecimal;

public record ProductResponseDTO(
        Integer id,
        String name,
        String description,
        BigDecimal price,
        Integer stock,
        String image
) {}
