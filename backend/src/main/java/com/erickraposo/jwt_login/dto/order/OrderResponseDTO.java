package com.erickraposo.jwt_login.dto.order;

import com.erickraposo.jwt_login.domain.order.PaymentMethod;

import java.math.BigDecimal;
import java.util.List;

public record OrderResponseDTO(
        String name,
        String email,
        String address,
        PaymentMethod paymentMethod,
        BigDecimal totalAmount,
        List<OrderItemResponseDTO> orderItems
) {}
