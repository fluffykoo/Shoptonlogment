package com.example.shoptonlogement_logement_service.service;

import com.example.shoptonlogement_logement_service.dto.LogementRequest;
import com.example.shoptonlogement_logement_service.entity.Logement;

import java.math.BigDecimal;
import java.util.List;

public interface LogementService {

    Logement create(LogementRequest request);

    List<Logement> getAll();

    Logement getById(Long id);

    List<Logement> search(String type, String ville, BigDecimal budgetMax);

    Logement update(Long id, LogementRequest request);

    void delete(Long id);
}
