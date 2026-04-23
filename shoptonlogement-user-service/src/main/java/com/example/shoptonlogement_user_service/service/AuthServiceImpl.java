package com.example.shoptonlogement_user_service.service;

import com.example.shoptonlogement_user_service.dto.*;
import com.example.shoptonlogement_user_service.entity.User;
import com.example.shoptonlogement_user_service.messaging.RabbitMQConfig;
import com.example.shoptonlogement_user_service.messaging.UserEvent;
import com.example.shoptonlogement_user_service.repository.AuthRepository;
import com.example.shoptonlogement_user_service.security.JWTUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final AuthRepository authRepository;
    private final PasswordEncoder passwordEncoder;
    private final JWTUtil jwtUtil;
    private final AuthenticationManager authenticationManager;
    private final RabbitTemplate rabbitTemplate;

    @Override
    public RegisterResponse register(RegisterDTO registerDTO) {
        User user = new User();
        user.setNom(registerDTO.getNom());
        user.setPrenom(registerDTO.getPrenom());
        user.setEmail(registerDTO.getEmail());
        user.setPassword(passwordEncoder.encode(registerDTO.getPassword()));
        user.setRoles(registerDTO.getRoles());
        authRepository.save(user);
        rabbitTemplate.convertAndSend(RabbitMQConfig.QUEUE_USER_INSCRIPTION,
                new UserEvent("INSCRIPTION", registerDTO.getEmail(),
                        registerDTO.getRoles().stream().map(Enum::name).collect(Collectors.toSet())));
        return new RegisterResponse("Inscription réussie !", registerDTO.getEmail());
    }

    @Override
    public LoginResponse login(LoginDTO loginDTO) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        loginDTO.getEmail(),
                        loginDTO.getPassword()
                )
        );
        User user = authRepository.findByEmail(loginDTO.getEmail())
                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable"));
        if (!user.getRoles().contains(loginDTO.getRole())) {
            throw new RuntimeException("Vous n'avez pas le rôle " + loginDTO.getRole().name());
        }
        String token = jwtUtil.generateToken(user.getEmail(), loginDTO.getRole().name(), user.getId());
        return new LoginResponse(token, loginDTO.getRole().name());
    }
}