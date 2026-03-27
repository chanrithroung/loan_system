package com.example.loansystem.service;

import com.example.loansystem.dto.auth.LoginRequest;
import com.example.loansystem.dto.auth.LoginResponse;
import com.example.loansystem.dto.auth.UserProfileResponse;
import com.example.loansystem.security.AppUserDetails;
import com.example.loansystem.security.JwtTokenProvider;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider jwtTokenProvider;

    public AuthService(AuthenticationManager authenticationManager, JwtTokenProvider jwtTokenProvider) {
        this.authenticationManager = authenticationManager;
        this.jwtTokenProvider = jwtTokenProvider;
    }

    public LoginResponse login(LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.email(), request.password())
        );
        AppUserDetails userDetails = (AppUserDetails) authentication.getPrincipal();
        return new LoginResponse(jwtTokenProvider.generateToken(userDetails), toProfile(userDetails));
    }

    public UserProfileResponse currentUser(AppUserDetails userDetails) {
        return toProfile(userDetails);
    }

    private UserProfileResponse toProfile(AppUserDetails userDetails) {
        return new UserProfileResponse(
                userDetails.getId(),
                userDetails.getFullName(),
                userDetails.getEmail(),
                userDetails.getRole()
        );
    }
}
