package com.example.loansystem.controller;

import com.example.loansystem.dto.auth.LoginRequest;
import com.example.loansystem.dto.auth.LoginResponse;
import com.example.loansystem.dto.auth.UserProfileResponse;
import com.example.loansystem.security.AppUserDetails;
import com.example.loansystem.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest request) {
        return authService.login(request);
    }

    @GetMapping("/me")
    public UserProfileResponse me(@AuthenticationPrincipal AppUserDetails userDetails) {
        return authService.currentUser(userDetails);
    }
}
