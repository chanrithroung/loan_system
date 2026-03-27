package com.example.loansystem.dto.repayment;

import java.math.BigDecimal;
import java.time.LocalDate;

public record RepaymentResponse(
        Long id,
        Long loanId,
        String loanCode,
        String customerName,
        Integer installmentNumber,
        LocalDate dueDate,
        BigDecimal amountDue,
        BigDecimal amountPaid,
        BigDecimal outstandingAmount,
        LocalDate paidDate,
        String status
) {
}
