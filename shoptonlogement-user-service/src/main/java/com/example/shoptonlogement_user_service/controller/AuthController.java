package com.example.shoptonlogement_user_service.controller;

import com.example.shoptonlogement_user_service.dto.LoginDTO;
import com.example.shoptonlogement_user_service.dto.LoginResponse;
import com.example.shoptonlogement_user_service.dto.RegisterDTO;
import com.example.shoptonlogement_user_service.dto.RegisterResponse;
import com.example.shoptonlogement_user_service.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    // POST /auth/register
    @PostMapping("/register")
    public ResponseEntity<RegisterResponse> register(@Valid @RequestBody RegisterDTO registerDTO) {
        RegisterResponse response = authService.register(registerDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // POST /auth/login
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginDTO loginDTO) {
        LoginResponse response = authService.login(loginDTO);
        return ResponseEntity.ok(response);
    }

    // GET /auth/profile (route protégée)
    @GetMapping("/profile")
    public ResponseEntity<String> profile() {
        return ResponseEntity.ok("Accès autorisé !");
    }
}