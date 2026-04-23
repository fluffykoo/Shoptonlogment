package com.example.shoptonlogement_reservation.messaging;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ReservationEvent {
    private String type;        // CREEE | ACCEPTEE | REFUSEE
    private Long idDemandeur;
    private Long idAnnonce;
    private Long proprietaireId;
    private String statut;
}
