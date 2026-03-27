package com.example.loansystem.dto.loan;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;

public record LoanRequest(
        @NotNull(message = "Customer is required") Long customerId,
        @NotNull(message = "Principal amount is required")
        @DecimalMin(value = "0.01", message = "Principal amount must be greater than 0")
        BigDecimal principalAmount,
        @NotNull(message = "Interest rate is required")
        @DecimalMin(value = "0.00", message = "Interest rate must be at least 0")
        BigDecimal interestRate,
        @NotNull(message = "Term is required")
        @Min(value = 1, message = "Term must be greater than 0")
        Integer termMonths
) {
}
