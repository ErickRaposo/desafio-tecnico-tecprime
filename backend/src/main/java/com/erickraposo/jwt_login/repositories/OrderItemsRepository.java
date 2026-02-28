package com.erickraposo.jwt_login.repositories;

import com.erickraposo.jwt_login.domain.order.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderItemsRepository extends JpaRepository<OrderItem, Integer> {
}
