package com.example.shoptonlogement_logement_service.controller;

import com.example.shoptonlogement_logement_service.dto.LogementRequest;
import com.example.shoptonlogement_logement_service.entity.Logement;
import com.example.shoptonlogement_logement_service.service.LogementService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/logements")
public class LogementController {

    private final LogementService logementService;

    public LogementController(LogementService logementService) {
        this.logementService = logementService;
    }

    @PostMapping
    public ResponseEntity<Logement> create(@Valid @RequestBody LogementRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(logementService.create(request));
    }

    @GetMapping
    public ResponseEntity<List<Logement>> getAll() {
        return ResponseEntity.ok(logementService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Logement> getById(@PathVariable Long id) {
        return ResponseEntity.ok(logementService.getById(id));
    }

    @GetMapping("/search")
    public ResponseEntity<List<Logement>> search(
            @RequestParam(required = false) String type,
            @RequestParam(required = false) String ville,
            @RequestParam(required = false) BigDecimal budgetMax
    ) {
        return ResponseEntity.ok(logementService.search(type, ville, budgetMax));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Logement> update(@PathVariable Long id, @Valid @RequestBody LogementRequest request) {
        return ResponseEntity.ok(logementService.update(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        logementService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
