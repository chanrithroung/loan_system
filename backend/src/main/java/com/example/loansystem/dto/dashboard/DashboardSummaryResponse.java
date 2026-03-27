package com.example.loansystem.dto.dashboard;

import java.math.BigDecimal;

public record DashboardSummaryResponse(
        long totalCustomers,
        long totalActiveLoans,
        long overdueLoansCount,
        BigDecimal totalCollectedAmount
) {
}
