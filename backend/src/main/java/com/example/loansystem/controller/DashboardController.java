package com.example.loansystem.controller;

import com.example.loansystem.dto.dashboard.DashboardSummaryResponse;
import com.example.loansystem.service.DashboardService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/summary")
    @PreAuthorize("hasAnyRole('ADMIN', 'LOAN_OFFICER')")
    public DashboardSummaryResponse summary() {
        return dashboardService.summary();
    }
}
