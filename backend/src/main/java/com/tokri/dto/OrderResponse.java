package com.tokri.dto;

import com.tokri.entity.Order;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

public record OrderResponse(Long id, String address, BigDecimal total, Instant createdAt, List<Item> items) {
    public record Item(String name, String image, int quantity, BigDecimal price) {}

    public static OrderResponse from(Order o) {
        return new OrderResponse(o.getId(), o.getAddress(), o.getTotal(), o.getCreatedAt(),
                o.getItems().stream()
                        .map(i -> new Item(i.getProduct().getName(), i.getProduct().getImage(), i.getQuantity(), i.getPrice()))
                        .toList());
    }
}
