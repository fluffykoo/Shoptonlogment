package com.example.shoptonlogement_user_service.controller;

import com.example.shoptonlogement_user_service.dto.UserPublicDTO;
import com.example.shoptonlogement_user_service.repository.AuthRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/users")
@RequiredArgsConstructor
public class UserController {

    private final AuthRepository authRepository;

    @GetMapping("/{id}")
    public ResponseEntity<UserPublicDTO> getPublicInfo(@PathVariable Long id) {
        return authRepository.findById(id)
                .map(u -> ResponseEntity.ok(new UserPublicDTO(u.getId(), u.getPrenom() + " " + u.getNom())))
                .orElse(ResponseEntity.notFound().build());
    }
}
