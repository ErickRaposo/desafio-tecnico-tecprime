package com.erickraposo.jwt_login.dto.external;

import java.math.BigDecimal;

public record ExternalProductDTO(
        Integer id,
        String title,
        BigDecimal price,
        String description,
        String category,
        String image
) {}
