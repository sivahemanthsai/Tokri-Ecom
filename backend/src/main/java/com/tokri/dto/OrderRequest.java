package com.tokri.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.util.List;

public record OrderRequest(
        @NotBlank(message = "Enter a delivery address") @Size(max = 300) String address,
        @NotEmpty(message = "Your cart is empty") List<@NotNull @Valid Item> items) {

    // Note: no price here. The server decides the price, not the browser.
    public record Item(
            @NotNull Long productId,
            @Min(value = 1, message = "Quantity must be at least 1") @Max(1000) int quantity) {}
}
