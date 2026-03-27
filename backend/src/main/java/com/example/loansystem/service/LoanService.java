package com.example.loansystem.service;

import com.example.loansystem.dto.loan.DisburseLoanRequest;
import com.example.loansystem.dto.loan.LoanCustomerSummaryResponse;
import com.example.loansystem.dto.loan.LoanRequest;
import com.example.loansystem.dto.loan.LoanResponse;
import com.example.loansystem.entity.Customer;
import com.example.loansystem.entity.Loan;
import com.example.loansystem.entity.Repayment;
import com.example.loansystem.enums.LoanStatus;
import com.example.loansystem.enums.RepaymentStatus;
import com.example.loansystem.exception.BadRequestException;
import com.example.loansystem.exception.ResourceNotFoundException;
import com.example.loansystem.repository.LoanRepository;
import com.example.loansystem.repository.RepaymentRepository;
import com.example.loansystem.utils.CodeGenerator;
import com.example.loansystem.utils.MoneyUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.List;

@Service
public class LoanService {

    private final LoanRepository loanRepository;
    private final RepaymentRepository repaymentRepository;
    private final CustomerService customerService;

    public LoanService(LoanRepository loanRepository, RepaymentRepository repaymentRepository, CustomerService customerService) {
        this.loanRepository = loanRepository;
        this.repaymentRepository = repaymentRepository;
        this.customerService = customerService;
    }

    @Transactional
    public LoanResponse create(LoanRequest request) {
        Customer customer = customerService.findEntity(request.customerId());
        Loan loan = new Loan();
        loan.setLoanCode(CodeGenerator.generate("LOAN"));
        loan.setCustomer(customer);
        loan.setStatus(LoanStatus.PENDING);
        applyLoanTerms(loan, request);
        return toResponse(loanRepository.save(loan));
    }

    @Transactional(readOnly = true)
    public List<LoanResponse> list(String status, Long customerId) {
        List<Loan> loans;
        if (customerId != null) {
            loans = loanRepository.findByCustomerIdOrderByCreatedAtDesc(customerId);
        } else if (status != null && !status.isBlank()) {
            loans = loanRepository.findByStatusOrderByCreatedAtDesc(parseLoanStatus(status));
        } else {
            loans = loanRepository.findAll().stream()
                    .sorted((left, right) -> right.getCreatedAt().compareTo(left.getCreatedAt()))
                    .toList();
        }
        return loans.stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public LoanResponse get(Long id) {
        return toResponse(findEntity(id));
    }

    @Transactional
    public LoanResponse update(Long id, LoanRequest request) {
        Loan loan = findEntity(id);
        if (loan.getStatus() != LoanStatus.PENDING) {
            throw new BadRequestException("Only pending loans can be updated");
        }
        Customer customer = customerService.findEntity(request.customerId());
        loan.setCustomer(customer);
        applyLoanTerms(loan, request);
        return toResponse(loanRepository.save(loan));
    }

    @Transactional
    public LoanResponse approve(Long id) {
        Loan loan = findEntity(id);
        if (loan.getStatus() != LoanStatus.PENDING) {
            throw new BadRequestException("Only pending loans can be approved");
        }
        loan.setStatus(LoanStatus.APPROVED);
        return toResponse(loanRepository.save(loan));
    }

    @Transactional
    public LoanResponse reject(Long id) {
        Loan loan = findEntity(id);
        if (loan.getStatus() != LoanStatus.PENDING) {
            throw new BadRequestException("Only pending loans can be rejected");
        }
        loan.setStatus(LoanStatus.REJECTED);
        return toResponse(loanRepository.save(loan));
    }

    @Transactional
    public LoanResponse disburse(Long id, DisburseLoanRequest request) {
        Loan loan = findEntity(id);
        if (loan.getStatus() != LoanStatus.APPROVED) {
            throw new BadRequestException("Only approved loans can be disbursed");
        }

        loan.setStatus(LoanStatus.DISBURSED);
        loan.setDisbursementDate(request != null && request.disbursementDate() != null ? request.disbursementDate() : LocalDate.now());
        loanRepository.save(loan);

        if (repaymentRepository.findByLoanIdOrderByInstallmentNumberAsc(loan.getId()).isEmpty()) {
            generateRepaymentSchedule(loan);
        }

        return toResponse(loan);
    }

    @Transactional(readOnly = true)
    public Loan findEntity(Long id) {
        return loanRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Loan not found"));
    }

    private void applyLoanTerms(Loan loan, LoanRequest request) {
        BigDecimal principal = MoneyUtils.scale(request.principalAmount());
        BigDecimal rate = request.interestRate().setScale(2, RoundingMode.HALF_UP);
        BigDecimal interest = principal.multiply(rate).divide(BigDecimal.valueOf(100), 2, RoundingMode.HALF_UP);
        BigDecimal totalPayment = MoneyUtils.scale(principal.add(interest));
        BigDecimal monthlyPayment = totalPayment.divide(BigDecimal.valueOf(request.termMonths()), 2, RoundingMode.HALF_UP);

        loan.setPrincipalAmount(principal);
        loan.setInterestRate(rate);
        loan.setTermMonths(request.termMonths());
        loan.setTotalPayment(totalPayment);
        loan.setMonthlyPayment(monthlyPayment);
    }

    private void generateRepaymentSchedule(Loan loan) {
        LocalDate startDate = loan.getDisbursementDate() == null ? LocalDate.now() : loan.getDisbursementDate();
        BigDecimal scheduledAmount = BigDecimal.ZERO.setScale(2, RoundingMode.HALF_UP);
        for (int installment = 1; installment <= loan.getTermMonths(); installment++) {
            Repayment repayment = new Repayment();
            repayment.setLoan(loan);
            repayment.setInstallmentNumber(installment);
            repayment.setDueDate(startDate.plusMonths(installment));
            BigDecimal amountDue = installment == loan.getTermMonths()
                    ? MoneyUtils.scale(loan.getTotalPayment().subtract(scheduledAmount))
                    : loan.getMonthlyPayment();
            repayment.setAmountDue(amountDue);
            repayment.setAmountPaid(BigDecimal.ZERO.setScale(2, RoundingMode.HALF_UP));
            repayment.setStatus(RepaymentStatus.UNPAID);
            repaymentRepository.save(repayment);
            scheduledAmount = MoneyUtils.scale(scheduledAmount.add(amountDue));
        }
    }

    private LoanStatus parseLoanStatus(String rawStatus) {
        try {
            return LoanStatus.valueOf(rawStatus.trim().toUpperCase());
        } catch (IllegalArgumentException exception) {
            throw new BadRequestException("Invalid loan status: " + rawStatus);
        }
    }

    public LoanResponse toResponse(Loan loan) {
        BigDecimal totalPaid = repaymentRepository.findByLoanIdOrderByInstallmentNumberAsc(loan.getId()).stream()
                .map(Repayment::getAmountPaid)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        BigDecimal outstanding = MoneyUtils.scale(loan.getTotalPayment().subtract(totalPaid));

        return new LoanResponse(
                loan.getId(),
                loan.getLoanCode(),
                new LoanCustomerSummaryResponse(
                        loan.getCustomer().getId(),
                        loan.getCustomer().getCustomerCode(),
                        loan.getCustomer().getFullName(),
                        loan.getCustomer().getPhone()
                ),
                loan.getPrincipalAmount(),
                loan.getInterestRate(),
                loan.getTermMonths(),
                loan.getMonthlyPayment(),
                loan.getTotalPayment(),
                MoneyUtils.scale(totalPaid),
                outstanding.max(BigDecimal.ZERO).setScale(2, RoundingMode.HALF_UP),
                loan.getStatus().name(),
                loan.getDisbursementDate(),
                loan.getCreatedAt(),
                loan.getUpdatedAt()
        );
    }
}
