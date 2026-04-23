package com.example.shoptonlogement_reservation.service;

import com.example.shoptonlogement_reservation.dto.AnnonceCreateDTO;
import com.example.shoptonlogement_reservation.entity.Annonce;
import com.example.shoptonlogement_reservation.entity.Proprietaire;
import com.example.shoptonlogement_reservation.repository.AnnonceRepository;
import com.example.shoptonlogement_reservation.repository.ProprietaireRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AnnonceServiceImpl implements AnnonceService {

    private final AnnonceRepository annonceRepository;
    private final ProprietaireRepository proprietaireRepository;

    @Override
    @Transactional
    public Annonce createAnnonce(AnnonceCreateDTO dto, Long userId) {
        Annonce annonce = new Annonce();
        annonce.setTitre(dto.getTitre());
        annonce.setVille(dto.getVille());
        annonce.setPrix(dto.getPrix());
        annonce.setDisponible(true);
        annonce = annonceRepository.save(annonce);

        Proprietaire proprietaire = new Proprietaire();
        proprietaire.setIdProprietaire(userId);
        proprietaire.setIdAnnonce(annonce.getId());
        proprietaireRepository.save(proprietaire);

        return annonce;
    }

    @Override
    public List<Annonce> getAnnoncesDisponibles() {
        return annonceRepository.findByDisponibleTrue();
    }

    @Override
    public List<Annonce> getMesAnnonces(Long userId) {
        List<Long> annonceIds = proprietaireRepository.findByIdProprietaire(userId)
                .stream()
                .map(p -> p.getIdAnnonce())
                .toList();
        if (annonceIds.isEmpty()) return List.of();
        return annonceRepository.findAllById(annonceIds);
    }
}