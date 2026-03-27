package com.example.loansystem.controller;

import com.example.loansystem.dto.loan.DisburseLoanRequest;
import com.example.loansystem.dto.loan.LoanRequest;
import com.example.loansystem.dto.loan.LoanResponse;
import com.example.loansystem.dto.repayment.RecordRepaymentRequest;
import com.example.loansystem.dto.repayment.RepaymentResponse;
import com.example.loansystem.service.LoanService;
import com.example.loansystem.service.RepaymentService;
import jakarta.validation.Valid;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/loans")
public class LoanController {

    private final LoanService loanService;
    private final RepaymentService repaymentService;

    public LoanController(LoanService loanService, RepaymentService repaymentService) {
        this.loanService = loanService;
        this.repaymentService = repaymentService;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'LOAN_OFFICER')")
    public LoanResponse create(@Valid @RequestBody LoanRequest request) {
        return loanService.create(request);
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'LOAN_OFFICER')")
    public List<LoanResponse> list(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) Long customerId
    ) {
        return loanService.list(status, customerId);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'LOAN_OFFICER')")
    public LoanResponse get(@PathVariable Long id) {
        return loanService.get(id);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'LOAN_OFFICER')")
    public LoanResponse update(@PathVariable Long id, @Valid @RequestBody LoanRequest request) {
        return loanService.update(id, request);
    }

    @PostMapping("/{id}/approve")
    @PreAuthorize("hasRole('ADMIN')")
    public LoanResponse approve(@PathVariable Long id) {
        return loanService.approve(id);
    }

    @PostMapping("/{id}/reject")
    @PreAuthorize("hasRole('ADMIN')")
    public LoanResponse reject(@PathVariable Long id) {
        return loanService.reject(id);
    }

    @PostMapping("/{id}/disburse")
    @PreAuthorize("hasRole('ADMIN')")
    public LoanResponse disburse(@PathVariable Long id, @RequestBody(required = false) DisburseLoanRequest request) {
        return loanService.disburse(id, request);
    }

    @GetMapping("/{id}/repayments")
    @PreAuthorize("hasAnyRole('ADMIN', 'LOAN_OFFICER')")
    public List<RepaymentResponse> listRepayments(@PathVariable Long id) {
        return repaymentService.listByLoan(id);
    }

    @PostMapping("/{id}/repayments/pay")
    @PreAuthorize("hasAnyRole('ADMIN', 'LOAN_OFFICER')")
    public List<RepaymentResponse> pay(@PathVariable Long id, @Valid @RequestBody RecordRepaymentRequest request) {
        return repaymentService.recordPayment(id, request);
    }
}
