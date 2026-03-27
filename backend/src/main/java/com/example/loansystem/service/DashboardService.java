package com.example.loansystem.service;

import com.example.loansystem.dto.dashboard.DashboardSummaryResponse;
import com.example.loansystem.enums.LoanStatus;
import com.example.loansystem.repository.CustomerRepository;
import com.example.loansystem.repository.LoanRepository;
import com.example.loansystem.repository.RepaymentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class DashboardService {

    private final CustomerRepository customerRepository;
    private final LoanRepository loanRepository;
    private final RepaymentRepository repaymentRepository;
    private final RepaymentService repaymentService;

    public DashboardService(
            CustomerRepository customerRepository,
            LoanRepository loanRepository,
            RepaymentRepository repaymentRepository,
            RepaymentService repaymentService
    ) {
        this.customerRepository = customerRepository;
        this.loanRepository = loanRepository;
        this.repaymentRepository = repaymentRepository;
        this.repaymentService = repaymentService;
    }

    @Transactional
    public DashboardSummaryResponse summary() {
        repaymentService.refreshOverdueStatuses();
        BigDecimal totalCollected = repaymentRepository.sumCollectedAmount();
        return new DashboardSummaryResponse(
                customerRepository.count(),
                loanRepository.countByStatusIn(List.of(LoanStatus.APPROVED, LoanStatus.DISBURSED)),
                repaymentRepository.countDistinctOverdueLoans(),
                totalCollected
        );
    }
}
