package com.example.loansystem.service;

import com.example.loansystem.dto.repayment.RecordRepaymentRequest;
import com.example.loansystem.dto.repayment.RepaymentResponse;
import com.example.loansystem.entity.Loan;
import com.example.loansystem.entity.Repayment;
import com.example.loansystem.enums.LoanStatus;
import com.example.loansystem.enums.RepaymentStatus;
import com.example.loansystem.exception.BadRequestException;
import com.example.loansystem.repository.LoanRepository;
import com.example.loansystem.repository.RepaymentRepository;
import com.example.loansystem.utils.MoneyUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
public class RepaymentService {

    private final RepaymentRepository repaymentRepository;
    private final LoanRepository loanRepository;
    private final LoanService loanService;

    public RepaymentService(RepaymentRepository repaymentRepository, LoanRepository loanRepository, LoanService loanService) {
        this.repaymentRepository = repaymentRepository;
        this.loanRepository = loanRepository;
        this.loanService = loanService;
    }

    @Transactional
    public List<RepaymentResponse> listAll(String status) {
        refreshOverdueStatuses();
        List<Repayment> repayments = (status == null || status.isBlank())
                ? repaymentRepository.findAllByOrderByDueDateAsc()
                : repaymentRepository.findByStatusOrderByDueDateAsc(parseRepaymentStatus(status));
        return repayments.stream().map(this::toResponse).toList();
    }

    @Transactional
    public List<RepaymentResponse> listByLoan(Long loanId) {
        refreshOverdueStatuses();
        loanService.findEntity(loanId);
        return repaymentRepository.findByLoanIdOrderByInstallmentNumberAsc(loanId).stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public List<RepaymentResponse> recordPayment(Long loanId, RecordRepaymentRequest request) {
        Loan loan = loanService.findEntity(loanId);
        refreshOverdueStatuses();

        if (loan.getStatus() == LoanStatus.REJECTED || loan.getStatus() == LoanStatus.PENDING || loan.getStatus() == LoanStatus.APPROVED) {
            throw new BadRequestException("Only disbursed loans can receive repayments");
        }
        if (loan.getStatus() == LoanStatus.CLOSED) {
            throw new BadRequestException("Loan is already closed");
        }

        List<Repayment> schedule = repaymentRepository.findByLoanIdOrderByInstallmentNumberAsc(loanId);
        BigDecimal totalOutstanding = schedule.stream()
                .map(this::outstandingAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        if (request.amount().compareTo(totalOutstanding) > 0) {
            throw new BadRequestException("Payment amount exceeds the outstanding balance");
        }

        BigDecimal remaining = request.amount();
        LocalDate paymentDate = request.paidDate() == null ? LocalDate.now() : request.paidDate();

        for (Repayment repayment : schedule) {
            if (remaining.compareTo(BigDecimal.ZERO) <= 0) {
                break;
            }

            BigDecimal outstanding = outstandingAmount(repayment);
            if (outstanding.compareTo(BigDecimal.ZERO) <= 0) {
                continue;
            }

            BigDecimal applied = remaining.min(outstanding);
            repayment.setAmountPaid(MoneyUtils.scale(repayment.getAmountPaid().add(applied)));
            repayment.setPaidDate(paymentDate);

            BigDecimal newOutstanding = outstandingAmount(repayment);
            if (newOutstanding.compareTo(BigDecimal.ZERO) == 0) {
                repayment.setStatus(RepaymentStatus.PAID);
            } else if (repayment.getDueDate().isBefore(LocalDate.now())) {
                repayment.setStatus(RepaymentStatus.OVERDUE);
            } else {
                repayment.setStatus(RepaymentStatus.PARTIAL);
            }

            repaymentRepository.save(repayment);
            remaining = remaining.subtract(applied);
        }

        refreshOverdueStatuses();
        closeLoanIfSettled(loanId);
        return listByLoan(loanId);
    }

    @Transactional
    public void refreshOverdueStatuses() {
        LocalDate today = LocalDate.now();
        for (Repayment repayment : repaymentRepository.findAll()) {
            BigDecimal outstanding = outstandingAmount(repayment);
            if (outstanding.compareTo(BigDecimal.ZERO) == 0) {
                repayment.setStatus(RepaymentStatus.PAID);
            } else if (repayment.getDueDate().isBefore(today)) {
                repayment.setStatus(RepaymentStatus.OVERDUE);
            } else if (repayment.getAmountPaid().compareTo(BigDecimal.ZERO) > 0) {
                repayment.setStatus(RepaymentStatus.PARTIAL);
            } else {
                repayment.setStatus(RepaymentStatus.UNPAID);
            }
        }
    }

    private void closeLoanIfSettled(Long loanId) {
        Loan loan = loanService.findEntity(loanId);
        boolean allPaid = repaymentRepository.findByLoanIdOrderByInstallmentNumberAsc(loanId).stream()
                .allMatch(repayment -> repayment.getStatus() == RepaymentStatus.PAID);

        if (allPaid) {
            loan.setStatus(LoanStatus.CLOSED);
            loanRepository.save(loan);
        }
    }

    private BigDecimal outstandingAmount(Repayment repayment) {
        return MoneyUtils.scale(repayment.getAmountDue().subtract(repayment.getAmountPaid())).max(BigDecimal.ZERO);
    }

    private RepaymentStatus parseRepaymentStatus(String rawStatus) {
        try {
            return RepaymentStatus.valueOf(rawStatus.trim().toUpperCase());
        } catch (IllegalArgumentException exception) {
            throw new BadRequestException("Invalid repayment status: " + rawStatus);
        }
    }

    private RepaymentResponse toResponse(Repayment repayment) {
        return new RepaymentResponse(
                repayment.getId(),
                repayment.getLoan().getId(),
                repayment.getLoan().getLoanCode(),
                repayment.getLoan().getCustomer().getFullName(),
                repayment.getInstallmentNumber(),
                repayment.getDueDate(),
                repayment.getAmountDue(),
                repayment.getAmountPaid(),
                outstandingAmount(repayment),
                repayment.getPaidDate(),
                repayment.getStatus().name()
        );
    }
}
