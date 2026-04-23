package com.example.shoptonlogement_logement_service.service;

import com.example.shoptonlogement_logement_service.dto.LogementRequest;
import com.example.shoptonlogement_logement_service.entity.Logement;
import com.example.shoptonlogement_logement_service.repository.LogementRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
public class LogementServiceImpl implements LogementService {

    private final LogementRepository logementRepository;

    public LogementServiceImpl(LogementRepository logementRepository) {
        this.logementRepository = logementRepository;
    }

    @Override
    public Logement create(LogementRequest request) {
        Logement logement = new Logement();
        applyRequest(logement, request);
        return logementRepository.save(logement);
    }

    @Override
    public List<Logement> getAll() {
        return logementRepository.findAll();
    }

    @Override
    public Logement getById(Long id) {
        return logementRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Logement introuvable"));
    }

    @Override
    public List<Logement> search(String type, String ville, BigDecimal budgetMax) {
        return logementRepository.searchAvailable(emptyToNull(type), emptyToNull(ville), budgetMax);
    }

    @Override
    public Logement update(Long id, LogementRequest request) {
        Logement logement = getById(id);
        applyRequest(logement, request);
        return logementRepository.save(logement);
    }

    @Override
    public void delete(Long id) {
        Logement logement = getById(id);
        logementRepository.delete(logement);
    }

    private void applyRequest(Logement logement, LogementRequest request) {
        logement.setTitre(request.getTitre());
        logement.setDescription(request.getDescription());
        logement.setType(request.getType());
        logement.setVille(request.getVille());
        logement.setBudget(request.getBudget());
        logement.setSurface(request.getSurface());
        logement.setDisponible(request.getDisponible());
        logement.setProprietaireId(request.getProprietaireId());
    }

    private String emptyToNull(String value) {
        if (value == null || value.isBlank()) {
            return null;
        }
        return value;
    }
}
