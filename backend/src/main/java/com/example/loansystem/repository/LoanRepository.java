package com.example.loansystem.repository;

import com.example.loansystem.entity.Loan;
import com.example.loansystem.enums.LoanStatus;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Collection;
import java.util.List;

public interface LoanRepository extends JpaRepository<Loan, Long> {

    @Override
    @EntityGraph(attributePaths = "customer")
    List<Loan> findAll();

    @EntityGraph(attributePaths = "customer")
    List<Loan> findByStatusOrderByCreatedAtDesc(LoanStatus status);

    @EntityGraph(attributePaths = "customer")
    List<Loan> findByCustomerIdOrderByCreatedAtDesc(Long customerId);

    long countByStatusIn(Collection<LoanStatus> statuses);
}
