package com.erickraposo.jwt_login.services;

import com.erickraposo.jwt_login.domain.order.Order;
import com.erickraposo.jwt_login.domain.order.OrderItem;
import com.erickraposo.jwt_login.domain.user.User;
import com.erickraposo.jwt_login.dto.external.ExternalProductDTO;
import com.erickraposo.jwt_login.dto.order.*;
import com.erickraposo.jwt_login.exceptions.NotFoundException;
import com.erickraposo.jwt_login.repositories.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.apache.coyote.BadRequestException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.security.Principal;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class OrderService {
    private final UserService userService;
    private final OrderRepository repository;
    private final ProductService productService;
    private final OrderItemsService orderItemsService;

    @Transactional
    public CreateOrderResponseDTO createOrder(OrderRequestDTO data, Principal connectedUser) {
        User user = userService.getAuthenticatedUser(connectedUser);

        Order order = new Order(data, user);

        order = repository.save(order);

        BigDecimal total = BigDecimal.ZERO;

        List<OrderItem> orderItems = new ArrayList<>();

        for (OrderItemsRequestDTO item: data.orderItems()) {
            ExternalProductDTO product = productService.getProductById(item.productId());

            OrderItem orderItem = new OrderItem();

            orderItem.setQuantity(item.quantity());
            orderItem.setProductId(item.productId());
            orderItem.setUnitPrice(product.price());
            orderItem.setOrder(order);

            BigDecimal price = product.price();
            BigDecimal quantity = BigDecimal.valueOf(item.quantity());

            BigDecimal subtotal = price.multiply(quantity);

            total = total.add(subtotal);

            order.getOrderItems().add(orderItem);
        }

        orderItemsService.saveAllOrderItems(orderItems);

        order.setTotalAmount(total);

        return new CreateOrderResponseDTO(order.getId());
    }

    public OrderResponseDTO getOrderById(Integer orderId, Principal connectedUser) {
        User user = userService.getAuthenticatedUser(connectedUser);

        Order order = repository.findByIdAndUserId(orderId, user.getId()).orElseThrow(() -> new NotFoundException("Order not found"));;

        return toResponseDto(order);
    }

    private OrderResponseDTO toResponseDto(Order order) {
        return new OrderResponseDTO(
                order.getCustomerName(),
                order.getCustomerEmail(),
                order.getCustomerAddress(),
                order.getPaymentMethod(),
                order.getTotalAmount(),
                order.getOrderItems()
                        .stream()
                        .map(orderItem -> (new OrderItemResponseDTO(
                                orderItem.getId(),
                                orderItem.getQuantity(),
                                orderItem.getUnitPrice(),
                                orderItem.getProductId()
                        ))
                ).toList()
        );
    }
}
