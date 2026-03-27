package com.example.loansystem.repository;

import com.example.loansystem.entity.Customer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface CustomerRepository extends JpaRepository<Customer, Long> {

    @Query("""
        select c from Customer c
        where lower(c.fullName) like lower(concat('%', :query, '%'))
           or lower(c.customerCode) like lower(concat('%', :query, '%'))
           or lower(c.phone) like lower(concat('%', :query, '%'))
           or lower(coalesce(c.email, '')) like lower(concat('%', :query, '%'))
        order by c.createdAt desc
        """)
    List<Customer> search(@Param("query") String query);
}
