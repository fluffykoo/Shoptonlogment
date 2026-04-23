package com.example.shoptonlogement_reservation.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Enumerated;
import jakarta.persistence.EnumType;
import jakarta.persistence.Id;
import jakarta.persistence.IdClass;
import jakarta.persistence.Table;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDate;

@Entity
@Table(name = "demande")
@IdClass(DemandeId.class)
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Demande {

    @Id
    @Column(name = "id_demandeur")
    private Long idDemandeur; // référence à Personne.id dans user-service

    @Id
    @Column(name = "id_annonce")
    private Long idAnnonce;

    @Column(name = "id_proprietaire", nullable = false)
    private Long proprietaireId;

    @Column(name = "date_debut", nullable = false)
    private LocalDate dateDebut;

    @Column(name = "date_fin", nullable = false)
    private LocalDate dateFin;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Statut statut;
}