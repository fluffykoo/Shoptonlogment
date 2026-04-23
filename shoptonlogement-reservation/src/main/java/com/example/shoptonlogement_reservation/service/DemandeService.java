package com.example.shoptonlogement_reservation.service;

import com.example.shoptonlogement_reservation.dto.DemandeCreateDTO;
import com.example.shoptonlogement_reservation.dto.StatutUpdateDTO;
import com.example.shoptonlogement_reservation.entity.Demande;

import java.util.List;

public interface DemandeService {
    Demande createDemande(DemandeCreateDTO dto, Long userId);
    List<Demande> getMesDemandesLocataire(Long userId);
    List<Demande> getMesDemandesProprietaire(Long proprietaireId);
    Demande updateStatut(Long idAnnonce, Long idDemandeur, StatutUpdateDTO dto, Long proprietaireId);
}