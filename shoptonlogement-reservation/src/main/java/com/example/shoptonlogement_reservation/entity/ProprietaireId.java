package com.example.shoptonlogement_reservation.entity;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProprietaireId implements Serializable {
    private Long idProprietaire;
    private Long idAnnonce;
}