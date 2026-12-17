package com.tokri.controller;

import com.tokri.dto.OrderRequest;
import com.tokri.dto.OrderResponse;
import com.tokri.service.OrderService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {
    private final OrderService orders;

    public OrderController(OrderService orders) {
        this.orders = orders;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public OrderResponse place(@Valid @RequestBody OrderRequest req, Principal principal) {
        return orders.placeOrder(principal.getName(), req);
    }

    @GetMapping
    public List<OrderResponse> mine(Principal principal) {
        return orders.findOrders(principal.getName());
    }
}
