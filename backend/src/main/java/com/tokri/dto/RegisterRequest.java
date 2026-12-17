package com.tokri.dto;

import jakarta.validation.constraints.*;

public record RegisterRequest(
        @NotBlank(message = "Enter your name") @Size(max = 100) String name,
        @NotBlank(message = "Enter your email") @Email(message = "Enter a valid email") String email,
        @NotNull(message = "Enter a password") @Size(min = 6, max = 64, message = "Password must be 6 to 64 characters") String password) {}
