package com.herko.pigeon.controller;

import com.herko.pigeon.dto.request.LoginRequest;
import com.herko.pigeon.dto.request.RefreshTokenRequest;
import com.herko.pigeon.dto.request.RegisterRequest;
import com.herko.pigeon.dto.response.LoginResponse;
import com.herko.pigeon.dto.response.RefreshTokenResponse;
import com.herko.pigeon.dto.response.RegisterResponse;
import com.herko.pigeon.entity.User;
import com.herko.pigeon.facade.AuthFacade;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthFacade authFacade;

    @PostMapping("/register")
    public ResponseEntity<RegisterResponse> register(@Valid @RequestBody RegisterRequest request) {
        RegisterResponse response = authFacade.register(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest request) {
        return authFacade.login(request);
    }

    @PostMapping("/refresh")
    public RefreshTokenResponse refresh(@Valid @RequestBody RefreshTokenRequest request) {
        return authFacade.refresh(request);
    }

    @PostMapping("/logout")
    public void logout(@AuthenticationPrincipal User user) {
        authFacade.logout(user);
    }
}
