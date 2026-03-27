package com.example.loansystem.service;

import com.example.loansystem.dto.customer.CustomerRequest;
import com.example.loansystem.dto.customer.CustomerResponse;
import com.example.loansystem.entity.Customer;
import com.example.loansystem.exception.ResourceNotFoundException;
import com.example.loansystem.repository.CustomerRepository;
import com.example.loansystem.utils.CodeGenerator;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CustomerService {

    private final CustomerRepository customerRepository;

    public CustomerService(CustomerRepository customerRepository) {
        this.customerRepository = customerRepository;
    }

    @Transactional
    public CustomerResponse create(CustomerRequest request) {
        Customer customer = new Customer();
        customer.setCustomerCode(CodeGenerator.generate("CUS"));
        apply(customer, request);
        return toResponse(customerRepository.save(customer));
    }

    @Transactional(readOnly = true)
    public List<CustomerResponse> list(String query) {
        List<Customer> customers = (query == null || query.isBlank())
                ? customerRepository.findAll().stream().sorted((left, right) -> right.getCreatedAt().compareTo(left.getCreatedAt())).toList()
                : customerRepository.search(query.trim());
        return customers.stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public CustomerResponse get(Long id) {
        return toResponse(findEntity(id));
    }

    @Transactional
    public CustomerResponse update(Long id, CustomerRequest request) {
        Customer customer = findEntity(id);
        apply(customer, request);
        return toResponse(customerRepository.save(customer));
    }

    @Transactional(readOnly = true)
    public Customer findEntity(Long id) {
        return customerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found"));
    }

    private void apply(Customer customer, CustomerRequest request) {
        customer.setFullName(request.fullName().trim());
        customer.setPhone(request.phone().trim());
        customer.setEmail(request.email() == null || request.email().isBlank() ? null : request.email().trim().toLowerCase());
        customer.setAddress(request.address());
        customer.setDateOfBirth(request.dateOfBirth());
    }

    private CustomerResponse toResponse(Customer customer) {
        return new CustomerResponse(
                customer.getId(),
                customer.getCustomerCode(),
                customer.getFullName(),
                customer.getPhone(),
                customer.getEmail(),
                customer.getAddress(),
                customer.getDateOfBirth(),
                customer.getCreatedAt(),
                customer.getUpdatedAt()
        );
    }
}
