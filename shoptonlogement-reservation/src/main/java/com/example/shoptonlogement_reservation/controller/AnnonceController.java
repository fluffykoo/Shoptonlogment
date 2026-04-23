package com.example.shoptonlogement_reservation.controller;

import com.example.shoptonlogement_reservation.dto.AnnonceCreateDTO;
import com.example.shoptonlogement_reservation.entity.Annonce;
import com.example.shoptonlogement_reservation.security.UserPrincipal;
import com.example.shoptonlogement_reservation.service.AnnonceService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/annonces")
@RequiredArgsConstructor
public class AnnonceController {

    private final AnnonceService annonceService;

    /**
     * Liste toutes les annonces disponibles (accessible sans authentification).
     */
    @GetMapping
    public ResponseEntity<List<Annonce>> getAnnoncesDisponibles() {
        return ResponseEntity.ok(annonceService.getAnnoncesDisponibles());
    }

    /**
     * Retourne les annonces du propriétaire connecté (disponibles ou non).
     */
    @GetMapping("/mes-annonces")
    @PreAuthorize("hasRole('PROPRIETAIRE')")
    public ResponseEntity<List<Annonce>> getMesAnnonces(Authentication authentication) {
        UserPrincipal principal = (UserPrincipal) authentication.getPrincipal();
        return ResponseEntity.ok(annonceService.getMesAnnonces(principal.userId()));
    }

    /**
     * Crée une nouvelle annonce. Réservé aux propriétaires.
     */
    @PostMapping
    @PreAuthorize("hasRole('PROPRIETAIRE')")
    public ResponseEntity<Annonce> createAnnonce(@Valid @RequestBody AnnonceCreateDTO dto,
                                                  Authentication authentication) {
        UserPrincipal principal = (UserPrincipal) authentication.getPrincipal();
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(annonceService.createAnnonce(dto, principal.userId()));
    }
}