package com.erickraposo.jwt_login.controllers;

import com.erickraposo.jwt_login.domain.order.Order;
import com.erickraposo.jwt_login.dto.order.OrderRequestDTO;
import com.erickraposo.jwt_login.services.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.security.Principal;

@RestController
@RequestMapping("/orders")
@RequiredArgsConstructor
public class OrderController {
    private final OrderService orderService;

    @PostMapping()
    public ResponseEntity<Order> registerOrder(@RequestBody @Valid OrderRequestDTO data, Principal connectedUser) {
        Order newOrder = orderService.createOrder(data, connectedUser);

        return ResponseEntity.ok(newOrder);
    }
}
