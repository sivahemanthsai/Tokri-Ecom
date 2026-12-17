package com.tokri.dto;

import java.math.BigDecimal;

public record AccountResponse(Long id, String name, String email, long orderCount, BigDecimal totalSpent) {}
