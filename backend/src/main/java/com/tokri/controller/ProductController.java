package com.tokri.controller;

import com.tokri.entity.Product;
import com.tokri.service.ProductService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {
    private final ProductService products;

    public ProductController(ProductService products) {
        this.products = products;
    }

    @GetMapping
    public List<Product> all() {
        return products.findAll();
    }

    @GetMapping("/{id}")
    public Product one(@PathVariable Long id) {
        return products.findById(id);
    }
}
