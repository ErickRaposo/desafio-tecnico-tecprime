package com.erickraposo.jwt_login.controllers;

import com.erickraposo.jwt_login.domain.order.Order;
import com.erickraposo.jwt_login.dto.order.CreateOrderResponseDTO;
import com.erickraposo.jwt_login.dto.order.OrderRequestDTO;
import com.erickraposo.jwt_login.dto.order.OrderResponseDTO;
import com.erickraposo.jwt_login.services.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;

@RestController
@RequestMapping("/orders")
@RequiredArgsConstructor
public class OrderController {
    private final OrderService orderService;

    @PostMapping()
    public ResponseEntity<CreateOrderResponseDTO> registerOrder(@RequestBody @Valid OrderRequestDTO data, Principal connectedUser) {
        CreateOrderResponseDTO response = orderService.createOrder(data, connectedUser);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/{orderId}")
    public ResponseEntity<OrderResponseDTO> getOrderById(@PathVariable Integer orderId, Principal connectedUser) {
        OrderResponseDTO response = orderService.getOrderById(orderId, connectedUser);

        return ResponseEntity.ok(response);
    }
}
