package com.example.loansystem.dto.loan;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record LoanResponse(
        Long id,
        String loanCode,
        LoanCustomerSummaryResponse customer,
        BigDecimal principalAmount,
        BigDecimal interestRate,
        Integer termMonths,
        BigDecimal monthlyPayment,
        BigDecimal totalPayment,
        BigDecimal totalPaid,
        BigDecimal outstandingBalance,
        String status,
        LocalDate disbursementDate,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
}
