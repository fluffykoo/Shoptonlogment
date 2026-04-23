package com.example.shoptonlogement_user_service.messaging;

import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;

@Slf4j
@Component
public class UserEventConsumer {

    @RabbitListener(queues = RabbitMQConfig.QUEUE_USER_INSCRIPTION)
    public void onInscription(UserEvent event) {
        log.info("[NOTIFICATION] Nouvel utilisateur inscrit — {} avec rôles {}",
                event.getEmail(), event.getRoles());
    }
}
