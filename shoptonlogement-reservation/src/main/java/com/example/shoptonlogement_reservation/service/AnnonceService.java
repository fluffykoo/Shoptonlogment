package com.example.shoptonlogement_reservation.service;

import com.example.shoptonlogement_reservation.dto.AnnonceCreateDTO;
import com.example.shoptonlogement_reservation.entity.Annonce;

import java.util.List;

public interface AnnonceService {
    Annonce createAnnonce(AnnonceCreateDTO dto, Long userId);
    List<Annonce> getAnnoncesDisponibles();
    List<Annonce> getMesAnnonces(Long userId);
}