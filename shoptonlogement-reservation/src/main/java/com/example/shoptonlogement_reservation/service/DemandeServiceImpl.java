package com.example.shoptonlogement_reservation.service;

import com.example.shoptonlogement_reservation.dto.DemandeCreateDTO;
import com.example.shoptonlogement_reservation.dto.StatutUpdateDTO;
import com.example.shoptonlogement_reservation.entity.Demande;
import com.example.shoptonlogement_reservation.entity.DemandeId;
import com.example.shoptonlogement_reservation.entity.Statut;
import com.example.shoptonlogement_reservation.messaging.RabbitMQConfig;
import com.example.shoptonlogement_reservation.messaging.ReservationEvent;
import com.example.shoptonlogement_reservation.repository.DemandeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DemandeServiceImpl implements DemandeService {

    private final DemandeRepository demandeRepository;
    private final RabbitTemplate rabbitTemplate;

    @Override
    @Transactional
    public Demande createDemande(DemandeCreateDTO dto, Long userId) {
        if (dto.getDateFin().isBefore(dto.getDateDebut())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "La date de fin doit etre posterieure a la date de debut");
        }

        DemandeId id = new DemandeId(userId, dto.getIdAnnonce());
        if (demandeRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Vous avez déjà une demande pour cette annonce");
        }

        Demande demande = new Demande();
        demande.setIdDemandeur(userId);
        demande.setIdAnnonce(dto.getIdAnnonce());
        demande.setProprietaireId(dto.getProprietaireId());
        demande.setDateDebut(dto.getDateDebut());
        demande.setDateFin(dto.getDateFin());
        demande.setStatut(Statut.EN_COURS);
        Demande saved = demandeRepository.save(demande);
        rabbitTemplate.convertAndSend(RabbitMQConfig.QUEUE_RESERVATION_CREEE,
                new ReservationEvent("CREEE", userId, dto.getIdAnnonce(), dto.getProprietaireId(), "EN_COURS"));
        return saved;
    }

    @Override
    public List<Demande> getMesDemandesLocataire(Long userId) {
        return demandeRepository.findByIdDemandeur(userId);
    }

    @Override
    public List<Demande> getMesDemandesProprietaire(Long proprietaireId) {
        return demandeRepository.findByProprietaireId(proprietaireId);
    }

    @Override
    @Transactional
    public Demande updateStatut(Long idAnnonce, Long idDemandeur, StatutUpdateDTO dto, Long proprietaireId) {
        Demande demande = demandeRepository.findById(new DemandeId(idDemandeur, idAnnonce))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Demande introuvable"));

        if (!demande.getProprietaireId().equals(proprietaireId)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Vous n'etes pas proprietaire de cette annonce");
        }

        demande.setStatut(dto.getStatut());

        if (dto.getStatut() == Statut.ACCEPTE) {
            demandeRepository.findByIdAnnonce(idAnnonce).stream()
                    .filter(d -> !d.getIdDemandeur().equals(idDemandeur))
                    .forEach(d -> {
                        d.setStatut(Statut.ANCIENNE);
                        demandeRepository.save(d);
                    });
        }

        Demande updated = demandeRepository.save(demande);
        rabbitTemplate.convertAndSend(RabbitMQConfig.QUEUE_RESERVATION_STATUT,
                new ReservationEvent("STATUT_CHANGE", idDemandeur, idAnnonce, proprietaireId, dto.getStatut().name()));
        return updated;
    }
}