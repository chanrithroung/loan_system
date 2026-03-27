package com.example.loansystem.dto.loan;

public record LoanCustomerSummaryResponse(
        Long id,
        String customerCode,
        String fullName,
        String phone
) {
}
