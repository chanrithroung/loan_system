package com.example.loansystem.dto.auth;

public record LoginResponse(
        String token,
        UserProfileResponse user
) {
}
