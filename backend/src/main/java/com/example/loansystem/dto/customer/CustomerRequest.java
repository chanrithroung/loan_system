package com.example.loansystem.dto.customer;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Past;

import java.time.LocalDate;

public record CustomerRequest(
        @NotBlank(message = "Full name is required") String fullName,
        @NotBlank(message = "Phone is required") String phone,
        @Email(message = "Email must be valid") String email,
        String address,
        @Past(message = "Date of birth must be in the past") LocalDate dateOfBirth
) {
}
