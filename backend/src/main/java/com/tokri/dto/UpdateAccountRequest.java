package com.tokri.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record UpdateAccountRequest(
        @NotBlank(message = "Enter your name") @Size(max = 100, message = "Name is too long") String name) {}
