package com.example.shoptonlogement_reservation.messaging;

import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;

@Slf4j
@Component
public class ReservationEventConsumer {

    @RabbitListener(queues = RabbitMQConfig.QUEUE_RESERVATION_CREEE)
    public void onReservationCreee(ReservationEvent event) {
        log.info("[NOTIFICATION] Nouvelle demande de réservation — annonce #{} par locataire #{}",
                event.getIdAnnonce(), event.getIdDemandeur());
    }

    @RabbitListener(queues = RabbitMQConfig.QUEUE_RESERVATION_STATUT)
    public void onStatutChange(ReservationEvent event) {
        log.info("[NOTIFICATION] Demande #{}/{} mise à jour → {}",
                event.getIdAnnonce(), event.getIdDemandeur(), event.getStatut());
    }
}
