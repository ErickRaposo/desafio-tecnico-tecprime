package com.erickraposo.jwt_login.dto.order;

import java.math.BigDecimal;

public record OrderItemResponseDTO(
        Long id,
        Integer quantity,
        BigDecimal unitPrice,
        Integer productId
) {}
