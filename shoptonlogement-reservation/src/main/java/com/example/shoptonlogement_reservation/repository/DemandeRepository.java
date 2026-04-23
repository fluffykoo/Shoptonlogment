package com.example.shoptonlogement_reservation.repository;

import com.example.shoptonlogement_reservation.entity.Demande;
import com.example.shoptonlogement_reservation.entity.DemandeId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DemandeRepository extends JpaRepository<Demande, DemandeId> {
    List<Demande> findByIdAnnonce(Long idAnnonce);
    List<Demande> findByIdDemandeur(Long idDemandeur);
    List<Demande> findByProprietaireId(Long proprietaireId);
}