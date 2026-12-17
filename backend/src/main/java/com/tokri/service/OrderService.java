package com.tokri.service;

import com.tokri.dto.OrderRequest;
import com.tokri.dto.OrderResponse;
import com.tokri.entity.Order;
import com.tokri.entity.Product;
import com.tokri.entity.User;
import com.tokri.exception.ApiException;
import com.tokri.repository.OrderRepository;
import com.tokri.repository.ProductRepository;
import com.tokri.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;

@Service
public class OrderService {
    private final OrderRepository orders;
    private final ProductRepository products;
    private final UserRepository users;

    public OrderService(OrderRepository orders, ProductRepository products, UserRepository users) {
        this.orders = orders;
        this.products = products;
        this.users = users;
    }

    // @Transactional: if any item is out of stock, the whole order is rolled back
    @Transactional
    public OrderResponse placeOrder(String email, OrderRequest req) {
        User user = users.findByEmail(email)
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "Please log in again"));

        // Merge duplicate products; sorted by id so concurrent orders lock rows in the same order
        Map<Long, Integer> quantities = new TreeMap<>();
        req.items().forEach(i -> quantities.merge(i.productId(), i.quantity(), Integer::sum));

        Order order = new Order(user, req.address().trim());
        quantities.forEach((id, qty) -> {
            Product product = products.findById(id)
                    .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "A product in your cart no longer exists"));
            if (products.reduceStock(id, qty) == 0) {
                throw new ApiException(HttpStatus.CONFLICT, "Not enough stock for " + product.getName());
            }
            order.addItem(product, qty);
        });

        return OrderResponse.from(orders.save(order));
    }

    @Transactional(readOnly = true)
    public List<OrderResponse> findOrders(String email) {
        return orders.findByUserEmailOrderByCreatedAtDesc(email).stream().map(OrderResponse::from).toList();
    }
}
