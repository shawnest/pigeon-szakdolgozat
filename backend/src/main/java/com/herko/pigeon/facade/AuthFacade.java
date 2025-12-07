package com.herko.pigeon.facade;

import com.herko.pigeon.dto.request.LoginRequest;
import com.herko.pigeon.dto.request.RefreshTokenRequest;
import com.herko.pigeon.dto.request.RegisterRequest;
import com.herko.pigeon.dto.response.LoginResponse;
import com.herko.pigeon.dto.response.RefreshTokenResponse;
import com.herko.pigeon.dto.response.RegisterResponse;
import com.herko.pigeon.entity.User;
import com.herko.pigeon.service.PigeonService;
import com.herko.pigeon.service.RefreshTokenService;
import com.herko.pigeon.service.UserService;
import com.herko.pigeon.util.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
@RequiredArgsConstructor
public class AuthFacade {
    private final UserService userService;
    private final RefreshTokenService refreshTokenService;
    private final PigeonService pigeonService;
    private final JwtUtil jwtUtil;

    @Value("${jwt.access-token-expiration:900000}")
    private long accessTokenExpiration;

    @Transactional
    public RegisterResponse register(RegisterRequest request) {
        User user = userService.createUser(request);
        pigeonService.createInitialPigeons(user);

        return RegisterResponse.builder()
                .id(user.getId())
                .username(user.getUsername())
                .email(user.getEmail())
                .createdAt(user.getCreatedAt())
                .build();
    }

    @Transactional
    public LoginResponse login(LoginRequest request) {
        User user = userService.getUserByUsername(request.getUsername());

        if (!userService.validatePassword(request.getPassword(), user.getPassword())) {
            throw new IllegalArgumentException("Invalid username or password");
        }

        String accessToken = jwtUtil.generateAccessToken(user);
        String refreshToken = jwtUtil.generateRefreshToken(user.getUsername());

        refreshTokenService.createRefreshToken(user, refreshToken);

        return LoginResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .expiresIn(accessTokenExpiration / 1000)
                .build();
    }

    public RefreshTokenResponse refresh(RefreshTokenRequest request) {
        if (!refreshTokenService.isRefreshTokenValid(request.getRefreshToken())) {
            throw new IllegalArgumentException("Invalid or expired refresh token");
        }

        String username = refreshTokenService.getUsernameFromRefreshToken(request.getRefreshToken());
        String accessToken = jwtUtil.generateAccessToken(userService.getUserByUsername(username));

        return RefreshTokenResponse.builder()
                .accessToken(accessToken)
                .expiresIn(accessTokenExpiration / 1000)
                .build();
    }

    @Transactional
    public void logout(User user) {
        refreshTokenService.revokeAllUserTokens(user);
    }
}
