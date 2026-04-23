package com.example.shoptonlogement_reservation.controller;

import com.example.shoptonlogement_reservation.dto.DemandeCreateDTO;
import com.example.shoptonlogement_reservation.dto.StatutUpdateDTO;
import com.example.shoptonlogement_reservation.entity.Demande;
import com.example.shoptonlogement_reservation.security.UserPrincipal;
import com.example.shoptonlogement_reservation.service.DemandeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/demandes")
@RequiredArgsConstructor
public class DemandeController {

    private final DemandeService demandeService;

    /**
     * Crée une demande de réservation sur une annonce. Réservé aux locataires.
     */
    @PostMapping
    @PreAuthorize("hasRole('LOCATAIRE')")
    public ResponseEntity<Demande> createDemande(@Valid @RequestBody DemandeCreateDTO dto,
                                                  Authentication authentication) {
        UserPrincipal principal = (UserPrincipal) authentication.getPrincipal();
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(demandeService.createDemande(dto, principal.userId()));
    }

    /**
     * Retourne les demandes du locataire connecté.
     */
    @GetMapping("/mes-demandes")
    @PreAuthorize("hasRole('LOCATAIRE')")
    public ResponseEntity<List<Demande>> getMesDemandesLocataire(Authentication authentication) {
        UserPrincipal principal = (UserPrincipal) authentication.getPrincipal();
        return ResponseEntity.ok(demandeService.getMesDemandesLocataire(principal.userId()));
    }

    /**
     * Retourne toutes les demandes reçues sur les annonces du propriétaire connecté.
     */
    @GetMapping("/mes-annonces")
    @PreAuthorize("hasRole('PROPRIETAIRE')")
    public ResponseEntity<List<Demande>> getMesDemandesProprietaire(Authentication authentication) {
        UserPrincipal principal = (UserPrincipal) authentication.getPrincipal();
        return ResponseEntity.ok(demandeService.getMesDemandesProprietaire(principal.userId()));
    }

    /**
     * Accepte ou refuse une demande. Réservé au propriétaire de l'annonce concernée.
     * Statuts valides : ACCEPTE, REFUSE
     */
    @PutMapping("/{idAnnonce}/{idDemandeur}/statut")
    @PreAuthorize("hasRole('PROPRIETAIRE')")
    public ResponseEntity<Demande> updateStatut(@PathVariable Long idAnnonce,
                                                 @PathVariable Long idDemandeur,
                                                 @Valid @RequestBody StatutUpdateDTO dto,
                                                 Authentication authentication) {
        UserPrincipal principal = (UserPrincipal) authentication.getPrincipal();
        return ResponseEntity.ok(
                demandeService.updateStatut(idAnnonce, idDemandeur, dto, principal.userId()));
    }
}