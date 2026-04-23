package com.example.shoptonlogement_reservation.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "proprietaire")
@IdClass(ProprietaireId.class)
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Proprietaire {

    @Id
    @Column(name = "id_proprietaire")
    private Long idProprietaire; // référence à Personne.id dans user-service

    @Id
    @Column(name = "id_annonce")
    private Long idAnnonce;
}