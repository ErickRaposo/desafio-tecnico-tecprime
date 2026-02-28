package com.erickraposo.jwt_login.repositories;

import com.erickraposo.jwt_login.domain.order.Order;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface OrderRepository extends JpaRepository<Order, Integer> {
    Optional<Order> findByIdAndUserId(Integer transactionId, String id);
}
