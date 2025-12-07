package com.herko.pigeon.service;

import com.herko.pigeon.dto.request.LoginRequest;
import com.herko.pigeon.dto.request.RegisterRequest;
import com.herko.pigeon.dto.response.LoginResponse;
import com.herko.pigeon.dto.response.RegisterResponse;
import com.herko.pigeon.entity.User;
import com.herko.pigeon.exception.InvalidCredentialsException;
import com.herko.pigeon.exception.InvalidPasswordException;
import com.herko.pigeon.exception.UserAlreadyExistsException;
import com.herko.pigeon.repository.UserRepository;
import com.herko.pigeon.util.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Transactional
    public User createUser(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new UserAlreadyExistsException("Username '" + request.getUsername() + "' is already taken");
        }

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new UserAlreadyExistsException("Email '" + request.getEmail() + "' is already registered");
        }

        if (!request.getPassword().equals(request.getPasswordConfirmation())) {
            throw new InvalidPasswordException("Passwords do not match");
        }

        User user = User.builder()
                .username(request.getUsername())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .build();

        return userRepository.save(user);
    }

    public User getUserByUsername(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new InvalidCredentialsException("Invalid username or password"));
    }

    public boolean validatePassword(String rawPassword, String encodedPassword) {
        return passwordEncoder.matches(rawPassword, encodedPassword);
    }
}
