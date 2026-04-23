package com.example.shoptonlogement_reservation.repository;

import com.example.shoptonlogement_reservation.entity.Proprietaire;
import com.example.shoptonlogement_reservation.entity.ProprietaireId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProprietaireRepository extends JpaRepository<Proprietaire, ProprietaireId> {
    List<Proprietaire> findByIdProprietaire(Long idProprietaire);
    boolean existsByIdProprietaireAndIdAnnonce(Long idProprietaire, Long idAnnonce);
}