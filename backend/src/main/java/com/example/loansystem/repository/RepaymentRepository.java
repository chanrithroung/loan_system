package com.example.loansystem.repository;

import com.example.loansystem.entity.Repayment;
import com.example.loansystem.enums.RepaymentStatus;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.math.BigDecimal;
import java.util.List;

public interface RepaymentRepository extends JpaRepository<Repayment, Long> {

    @EntityGraph(attributePaths = {"loan", "loan.customer"})
    List<Repayment> findAllByOrderByDueDateAsc();

    @EntityGraph(attributePaths = {"loan", "loan.customer"})
    List<Repayment> findByStatusOrderByDueDateAsc(RepaymentStatus status);

    @EntityGraph(attributePaths = {"loan", "loan.customer"})
    List<Repayment> findByLoanIdOrderByInstallmentNumberAsc(Long loanId);

    @Query("select coalesce(sum(r.amountPaid), 0) from Repayment r")
    BigDecimal sumCollectedAmount();

    @Query("""
        select count(distinct r.loan.id) from Repayment r
        where r.status = com.example.loansystem.enums.RepaymentStatus.OVERDUE
        """)
    long countDistinctOverdueLoans();
}
