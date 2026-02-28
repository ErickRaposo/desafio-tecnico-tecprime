package com.erickraposo.jwt_login.services;

import com.erickraposo.jwt_login.domain.order.OrderItem;
import com.erickraposo.jwt_login.repositories.OrderItemsRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class OrderItemsService {
    private final OrderItemsRepository repository;

    public List<OrderItem> saveAllOrderItems(List<OrderItem> orderItems) {
        return repository.saveAll(orderItems);
    }
}
