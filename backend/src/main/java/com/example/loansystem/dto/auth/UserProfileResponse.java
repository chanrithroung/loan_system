package com.example.loansystem.dto.auth;

public record UserProfileResponse(
        Long id,
        String fullName,
        String email,
        String role
) {
}
