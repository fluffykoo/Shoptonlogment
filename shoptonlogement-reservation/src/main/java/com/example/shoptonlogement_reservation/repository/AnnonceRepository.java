package com.example.shoptonlogement_reservation.repository;

import com.example.shoptonlogement_reservation.entity.Annonce;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AnnonceRepository extends JpaRepository<Annonce, Long> {
    List<Annonce> findByDisponibleTrue();
}