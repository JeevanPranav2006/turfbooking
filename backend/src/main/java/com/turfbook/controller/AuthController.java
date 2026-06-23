package com.turfbook.controller;

import com.turfbook.dto.*;
import com.turfbook.model.User;
import com.turfbook.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired private AuthService authService;

    @PostMapping("/register")
    public AuthResponse register(@Valid @RequestBody RegisterRequest req) {
        return authService.register(req);
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest req) {
        return authService.login(req);
    }

    @GetMapping("/me")
    public UserDto me(Authentication auth) {
        Long userId = Long.parseLong(auth.getName());
        User user = authService.getUserById(userId);
        return UserDto.from(user);
    }
}
