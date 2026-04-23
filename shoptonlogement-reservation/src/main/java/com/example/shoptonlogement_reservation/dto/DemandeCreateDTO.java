package com.example.shoptonlogement_reservation.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DemandeCreateDTO {

    @NotNull(message = "L'identifiant de l'annonce est obligatoire")
    private Long idAnnonce;

    @NotNull(message = "La date de début est obligatoire")
    private LocalDate dateDebut;

    @NotNull(message = "La date de fin est obligatoire")
    private LocalDate dateFin;

    @NotNull(message = "L'identifiant du proprietaire est obligatoire")
    private Long proprietaireId;
}